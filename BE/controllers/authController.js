import bcrypt from "bcryptjs";          // For hashing and comparing passwords
import jwt from "jsonwebtoken";         // For creating authentication tokens (JWT)
import userModel from "../models/userModel.js";   // Mongoose User model
import transporter from "../config/nodemailer.js"; // Nodemailer config to send emails



// ========================== SIGNUP ==========================
export const signup = async (req, res) => {
  try {

    // Get user input from request body
    const { username, email, password } = req.body;

    // Check if any field is missing
    if (!username || !email || !password) {
      return res.json({ success: false, message: "Missing details" });
    }

    // Check if email already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.json({ success: false, message: "User already exists" });
    }

    // Hash the password before saving (secure)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user (initially NOT verified)
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
      isAccountVerified: false,
    });

    // ---------- Generate OTP ----------
    const otp = String(Math.floor(100000 + Math.random() * 900000)); // 6-digit OTP
    user.verifyOtp = otp;                                           // Store OTP in DB
    user.verifyOtpExpireAt = Date.now() + 10 * 60 * 1000;           // OTP expires in 10 minutes
    await user.save();


    // ---------- Send OTP Email ----------
    try {
      const mailOption = {
        from: process.env.SENDER_EMAIL,
        to: user.email,
        subject: "Verify your email",
        text: `Your OTP is ${otp}`,
      };

      await transporter.sendMail(mailOption);
    } 
    catch (mailerror) {
      console.error("OTP email failed:", mailerror.message);
    }


    // ---------- Create JWT Token ----------
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Store token in httpOnly cookie (secure)
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      message: "Signup successful. OTP sent to email.",
    });

  } 
  catch (e) {
    console.error("Signup error:", e);

    // ---------- Handle Duplicate username/email ----------
    if (e.code === 11000) {
      const field = Object.keys(e.keyPattern)[0];

      let message = "Duplicate value";
      if (field === "username") message = "Username is already taken";
      if (field === "email") message = "Email already registered";

      return res.json({
        success: false,
        message
      });
    }

    return res.status(500).json({
      success: false,
      message: e.message
    });
  }
};



// ========================== VERIFY EMAIL (OTP) ==========================
export const verifyEmail = async (req, res) => {

  const userId = req.user.id;   // From auth middleware (decoded JWT)
  const { otp } = req.body;

  // Check missing data
  if (!userId || !otp) {
    return res.json({
      success: false,
      message: "Missing Details"
    });
  }

  try {
    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    // Check if OTP expired
    if (user.verifyOtpExpireAt < Date.now()) {
      return res.json({
        success: false,
        message: "OTP is expired"
      });
    }

    // Check if OTP incorrect
    if (!user.verifyOtp || user.verifyOtp !== String(otp)) {
      return res.json({
        success: false,
        message: "Invalid OTP"
      });
    }

    // ---------- Mark user as verified ----------
    user.isAccountVerified = true;
    user.verifyOtp = "";
    user.verifyOtpExpireAt = 0;
    await user.save();


    // ---------- Send Welcome Email ----------
    try {
      const mailOption = {
        from: process.env.SENDER_EMAIL,
        to: user.email,
        subject: "Welcome to Brainly Application",
        text: `Welcome to our App. Your account has been created with email id: ${user.email}`
      };

      await transporter.sendMail(mailOption);
    } 
    catch (mailerror) {
      console.error("Welcome email failed:", mailerror.message);
    }

    return res.status(201).json({
      success: true,
      message: "Email verified successfully",
    });

  } 
  catch (error) {
   console.error("VerifyEmail error:", error);
    return res.json({
      success: false,
      message: error.message
    });
  }
};



// ========================== SIGNIN ==========================
export const signin = async (req, res) => {
  try {

    // Get login data
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Missing details",
      });
    }

    // Find user by username
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User does not exist",
      });
    }

    // Compare entered password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Store token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
    });

  } 
  catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




export const logout = async (req,res) => {

    try{
        
        res.clearCookie('token',{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:  process.env.NODE_ENV === "production" ? "none" : "strict",
            

        })

        return res.json({
            success: true,
            message: "User Logged out"
        })

    }
    catch(error){
        console.error("Logout error:", error);
        res.json({success: false,
            message: error.message
        })
    }
}




// ========================= Send Reset Password OTP =========================

export const sendResetOtp = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.json({
                success: false,
                message: "Email is required"
            });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOtp = otp;
        user.resetOtpExpiresAt = Date.now() + 15 * 60 * 1000;

        await user.save();

        try {
            const mailOption = {
                from: process.env.SENDER_EMAIL,
                to: user.email,
                subject: "Reset Password OTP",
                text: `Your OTP for resetting your password is ${otp}. It is valid for 15 minutes.`
            };

            await transporter.sendMail(mailOption);

        } catch (mailError) {
            console.error("Error sending reset password email:", mailError);
        }

        return res.status(200).json({
            success: true,
            message: "Password reset OTP sent successfully."
        });

    } catch (error) {
        console.error("Error in sendResetOtp:", error);

        return res.json({
            success: false,
            message: error.message
        });
    }
};


// ========================= Reset User Password =========================

export const resetPassword = async (req, res) => {
    try {

        const { email, otp, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return res.json({
                success: false,
                message: "Missing Details"
            });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }

        if (!user.resetOtp || user.resetOtp !== otp) {
            return res.json({
                success: false,
                message: "Invalid OTP"
            });
        }

        if (user.resetOtpExpiresAt < Date.now()) {
            return res.json({
                success: false,
                message: "OTP has expired"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = "";
        user.resetOtpExpiresAt = 0;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password has been reset successfully."
        });

    } catch (error) {
        console.error("Error in resetPassword:", error);

        return res.json({
            success: false,
            message: error.message
        });
    }
};


export const isAuthenticated = (req, res)=>{
try{
   return res.json({
     success: true,
      message: "User is Authenticated"
   })
}
catch(error){
 console.error("Authentication check error:", error);
    return res.json({
      success: false,
      message: error.message
    })
}
}





// export const signin =  async (req, res)=> {
//     const username = req.body.username;
//     const password = req.body.password;

//      const existingUser = await UserModel.findOne({
//         username,
//         password
//      })

//      if(existingUser){
//         const token = jwt.sign({
//             id: existingUser._id                        //  if you include _id in the token, Then every user gets a unique token, even if they have the same username. 
//         }, JWT_SECRET )

//         res.json({
//             token
//         })
//     }
//         else{
//             res.status(403).json({
//                 message: "Incorrect creadentials"
//             })
//         }
// }









// export const signup =  async (req, res) => {
    
//     // zod validation, hash the password
//     try{
//    const username = req.body.username;
//    const password =   req.body.password;
//    const email = req.body.email


//   if(!username || !email || !password){
//        return res.json(
//             { success: false,
//              message: "missing Details"
//         })
//     }


//         const existingUser = await userModel.findOne({email})

//         if(existingUser){
//            return res.json({
//                 success: false,
//                 message: "user already exists"
//             })
//         }

//         const hashedPassword = await bcrypt.hash(password, 10)

 
//    await UserModel.create({
//     username: username,
//     password: hashedPassword,
//    })


     
//         const token = jwt.sign({id: user._id}, 
//             process.env.JWT_SECRET,
//             {expiresIn: '7d'}
//         )

//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === "production",
//             sameSite:  process.env.NODE_ENV === "production" ? "none" : "strict",
//             maxAge: 7 * 24 * 60 * 60 * 1000

//         })




//    res.json({
//     message: "User signed in"
//     })
//     }
//     catch(e){
//         // console.log(e)
//         res.status(411).json({
//             message: "User already exists"
//         })
//     }

// }







