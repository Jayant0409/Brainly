import jwt from "jsonwebtoken";

const userAuth = async (req , res , next)=>{
    const {token} = req.cookies;

    if(!token){
        return res.json({
        success: false,
        message: "Not authorized, Login Again"
        })
     }

     try{
      
        const decodeToken = jwt.verify(token, process.env.JWT_SECRET) 

        if(decodeToken.id){
            // req.body.userId = decodeToken.id
             req.user = {
      id: decodeToken.id,
    };
        }
        else{
          return res.json({
            success: false,
            message: "Not authorized, Login Again"
          })
        }

       next();

     }
  
       catch(error){
         console.log("I am the error of Middleware ");
    return res.json({
      success: false,
      message: error.message
    })
       }

}

export default userAuth;