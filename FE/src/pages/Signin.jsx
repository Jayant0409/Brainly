import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/Input";
import { assets } from "../assets/assets.js";
import Button from "../components/Button";
import { useState } from "react";
import { toast } from "react-toastify";


export function Signin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

  const navigate = useNavigate();

  async function handleSignin(e) {
          
        if(loading) return
    try {
      e.preventDefault();
      setLoading(true);

      await axios.post( BACKEND_URL + "/api/v1/signin", { username, password },
         { withCredentials: true }
      );

      navigate("/MainDashboard", { replace: true });

    } catch (error) {
      // alert("afdas,gmg")
       toast.error(
    error.response?.data?.message  , { toastId: "login-error" } ||
    "Server not responding"
  )   
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white rounded-xl border p-8 w-80 space-y-4">

        {/* Title */}
        <h2 className="text-2xl text-black font-bold text-center mb-6">
          Login to your account
        </h2>  
        
           <form onSubmit={handleSignin} className="space-y-4">
         
        {/* username */}
      
        <Input
        type ="text"
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value) }
          required
          startIcon={<img src={assets.person_icon} className="w-4 h-4 " />}
        />
      


         {/* password  */}
         
        <Input
          name="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          startIcon={<img src={assets.lock_icon} className="w-4 h-4 " />}
        />
      

        <div className="text-right">
              <button
                type="button"
                onClick={() => navigate("/resetPassword")}
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot password?
              </button>
            </div>

        <Button
          type="submit"
          variant="primary"
          text="Signin"
          fullwidth
          loading={loading}
        />

        </form>


        <div className="text-center mt-6 text-sm">
            <span className="text-gray-300">Don’t have an account?</span>{" "}
              
              <button
                onClick={() => navigate("/signup")}
                className="text-blue-600 font-medium hover:underline"
              >
                Sign Up
              </button>
            </div>

      </div>
    </div>
  );
}




// export function Signin(){

//       const usernameRef = useRef();
//       const passwordRef = useRef();
//       const navigate = useNavigate();



//        async function signin(){
//         const username = usernameRef.current?.value;
//         const password = passwordRef.current?.value;
//         const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
//                 username,
//                 password
//         })
//         const jwt = response.data.token;
//         localStorage.setItem("token",jwt)
//         navigate("/Dashboard")
//         // redirect the user to the dashboard
//     }

//    return  <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
//          <div className=" bg-white rounded-xl border min-w-48 p-8">
//                <Input ref={usernameRef} placeholder="Username" />
//                <Input ref={passwordRef} placeholder="Password"/>
//                <div className="flex justify-center pt-4">
//                <Button
//                 onClick={signin}
//                 variant="primary" 
//                 text="Signin" 
//                 loading = {false} 
//                 fullwidth = {true}/>

//                </div>
            
//          </div>
      
//     </div>

// }


   
//   const [name, setName] = useState('')
//   const [password, setPassword] = useState('')


//   return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-200 w-screen ">
//       <div className=" p-8 rounded-xl shadow-lg w-full min-w-48 ">

//         {/* Title */}
//         <h2 className="text-2xl text-white font-bold text-center mb-6">
//           {isLogin ? "Login to your account" : "Create a new account"}
//         </h2>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-4">

//           {/* Name (Signup only) */}
//           {isLogin && (
//           <div className="w-full flex gap-3 p-3 border text-gray-200  rounded-md focus:outline-none ">
//             <img src={assets.person_icon} alt="" />
//             <Input
//               type="text"
//               name="name"
//               placeholder="Username"
//               value= "name"
//               onChange={(e)=> setName(e.target.value)}
//               required
//             />
//             </div>
//           )}

//           {/* Email
//           <div className="w-full flex gap-3 p-3 border text-gray-200 rounded-md focus:outline-none ">
//             <img src={assets.mail_icon} alt="" />
//           <Input
//             type="email"
//             name="email"
//             placeholder="Email Address"
//             value="email"
//             onChange={e=> setEmail(e.target.value)}
//             required = {required}
//           />
//           </div>
//      */}

//           {/* Password */}
//           <div className="w-full flex gap-3 p-3 border text-gray-200 rounded-md focus:outline-none ">
//             <img src={assets.lock_icon} alt="" />
//           <Input
//             type="password"
//             name="password"
//             placeholder="Password"
//            value={password}
//             onChange={e=> setPassword(e.target.value)}
//             required
//           />
//           </div>
          

//           {/* Forgot Password */}
//           {isLogin && (
//             <div className="text-right">
//               <button
//                 type="button"
//                 onClick={() => navigate("/resetPassword")}
//                 className="text-sm text-blue-600 hover:underline"
//               >
//                 Forgot password?
//               </button>
//             </div>
//           )}

//           {/* Submit Button */}

//           <Button 
//           type = "submit"
            
//                 variant="primary" 
//                 text="Signin" 
//                 loading = {false} 
//                 fullwidth = {true}
//           />

//         </form>

    
      

//         {/* Toggle */}
//         <div className="text-center mt-6 text-sm">
//           {isLogin ? (
//             <>
//             <span className="text-gray-300">Don’t have an account?</span>{" "}
              
//               <button
//                 onClick={() => setIsLogin(false)}
//                 className="text-blue-600 font-medium hover:underline"
//               >
//                 Sign Up
//               </button>
//             </>
//           ) : (
//             <>
//              <span className="text-gray-300"> Already have an account?</span>{" "}
//               <button
//                 onClick={() => setIsLogin(true)}
//                 className="text-blue-600  font-medium hover:underline"
//               >
//                 Login
//               </button>
//             </>
//           )}
//         </div>

//       </div>
//     </div>
//   );



// export default Login;



