import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/Input";
import { assets } from "../assets/assets.js";
import Button from "../components/Button";
import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";


export function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { getUserData } = useContext(AppContext);
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const navigate = useNavigate();

  async function handleSignin(e) {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);

      const response = await axios.post(
        BACKEND_URL + "/api/v1/signin",
        { email, password },
        { withCredentials: true }
      );

      if (response.data.success) {
        await getUserData();
        toast.success(response.data.message || "Login successful", {
          toastId: "signin-success",
        });
        navigate("/MainDashboard", { replace: true });
      } else {
        toast.error(response.data.message || "Login failed", {
          toastId: "signin-error",
        });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Server not responding",
        { toastId: "signin-error" }
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-screen bg-gray-50 flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[560px] border border-gray-100">
        
        {/* Left Column - Blue Hero Banner */}
        <div className="md:w-1/2 bg-blue-600 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle background glow circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-40 translate-x-1/3 translate-y-1/3" />

          {/* Logo */}
          <div className="flex items-center gap-2 text-xl font-bold z-10">
            <svg className="w-8 h-8 fill-current text-white" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
            <span>Brainly</span>
          </div>

          {/* Hero Headline */}
          <div className="my-auto py-8 z-10 max-w-sm">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-4">
              Your Second Brain for Links
            </h1>
            <p className="text-blue-100 text-sm md:text-base leading-relaxed">
              Save, organize and access your important links from anywhere.
            </p>
          </div>

          {/* Feature Badge Row */}
          <div className="flex items-center gap-3 pt-4 z-10">
            <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs text-blue-100 font-medium border border-white/10 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400"></span> Youtube
            </span>
            <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs text-blue-100 font-medium border border-white/10 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400"></span> Twitter
            </span>
            <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs text-blue-100 font-medium border border-white/10 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span> Notes
            </span>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-sm mx-auto w-full">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-1">
                Welcome back
              </h2>
              <p className="text-xs text-gray-500">
                Login to continue to your account.
              </p>
            </div>

            <form onSubmit={handleSignin} className="space-y-4">
              {/* Email Input */}
              <Input
                type="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                startIcon={<img src={assets.mail_icon} className="w-4 h-4" alt="email" />}
              />

              {/* Password Input */}
              <Input
                name="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                startIcon={<img src={assets.lock_icon} className="w-4 h-4" alt="password" />}
              />

              <div className="text-right">
                <button
                  type="button"
                  onClick={() => toast.info("Forgot password OTP link can be requested from your backend.")}
                  className="text-xs text-blue-600 hover:underline font-medium"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                text="Login"
                fullwidth
                loading={loading}
              />
            </form>

            {/* Divider */}
            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <span className="relative bg-white px-3 text-xs text-gray-400">
                or continue with
              </span>
            </div>

            {/* Google Login Button */}
            <button
              type="button"
              onClick={() => toast.info("Google Authentication can be linked with your OAuth provider.")}
              className="w-full py-2.5 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              Login with Google
            </button>

            {/* Navigation to Sign Up */}
            <div className="text-center mt-6 text-xs text-gray-500">
              Don’t have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="text-blue-600 font-semibold hover:underline"
              >
                Sign up
              </button>
            </div>
          </div>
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



