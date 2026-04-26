import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/Input";
import { assets } from "../assets/assets.js";
import Button from "../components/Button";
import { useState } from "react";
import { toast } from "react-toastify";

export function Signup() {
  // --- State Management ---
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false); // Controls button loading state and double-submits

  // Environment variable for API base URL
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  /**
   * Handles the signup form submission
   */
  async function handleSignup(e) {
    // Prevent default form reload behavior
    e.preventDefault();

    // Prevent multiple clicks while a request is in progress
    if (loading) return;

    try {
      setLoading(true);

      // Send POST request to backend with user credentials
      // { withCredentials: true } is used if your backend sets HTTP-only cookies
      const response = await axios.post(
        BACKEND_URL + "/api/v1/signup",
        { username, password, email },
        { withCredentials: true }
      );

      /**
       * Note: Axios wraps the backend response in a 'data' object.
       * We check response.data.success based on your API structure.
       */
      if (response.data.success) {
        toast.success(response.data.message || "Signup successful", {
          toastId: "signup-success",
        });

        // Redirect to email verification page on success
        navigate("/verify-email");
      } else {
        // Handle cases where status is 200 but registration failed (e.g., business logic error)
        toast.error(response.data.message, { toastId: "signup-error" } || "User already registered");
      }
    } catch (error) {
      // Extract error message from backend response or use a fallback string
      const errorMsg = error.response?.data?.message || "Server not responding";
      
      toast.error(errorMsg, { toastId: "Signup-error" });
    } finally {
      // Re-enable the button regardless of success or failure
      setLoading(false);
    }
  }

  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white rounded-xl border p-8 w-80 space-y-4">
        {/* Page Header */}
        <h2 className="text-2xl text-black font-bold text-center mb-6">
          Create your Account
        </h2>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-4">
          {/* Email Input */}
          <Input
            type="text"
            name="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            startIcon={<img src={assets.mail_icon} className="w-4 h-4" />}
          />

          {/* Username Input */}
          <Input
            type="text"
            name="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            startIcon={<img src={assets.person_icon} className="w-4 h-4" />}
          />

          {/* Password Input */}
          <Input
            name="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            startIcon={<img src={assets.lock_icon} className="w-4 h-4" />}
          />

          {/* Submit Button with built-in loading spinner logic */}
          <Button
            type="submit"
            variant="primary"
            text="Create Account"
            fullwidth
            loading={loading}
          />
        </form>

        {/* Navigation to Sign In */}
        <div className="text-center mt-6 text-sm">
          <span className="text-gray-300">Already have an account?</span>{" "}
          <button
            onClick={() => navigate("/Signin")}
            className="text-blue-600 font-medium hover:underline"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}








// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { Input } from "../components/Input";
// import { assets } from "../assets/assets.js";
// import Button from "../components/Button";
// import { useState } from "react";
// import { toast } from "react-toastify";


// export function Signup() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);

//   const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

//   const navigate = useNavigate();

//   async function handleSignup(e) {
          
//         if(loading) return
//     try {
//       e.preventDefault();
//       setLoading(true);

//      const response = await axios.post( BACKEND_URL + "/api/v1/signup", { username, password, email },
//          { withCredentials: true } 
//       );

//       if(response.success){
//           toast.success(
//   response.message || "Signup successful",
//   { toastId: "signup-success" });

//     navigate("/verify-email")

//       }else{
//          toast.error(response.message || "User already registered");
//       }
    

//     } catch (error) {
//        toast.error(
//     error.response?.data?.message  , { toastId: "Singup-error" } ||
//     "Server not responding"
//   )   
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
//       <div className="bg-white rounded-xl border p-8 w-80 space-y-4">

//         {/* Title */}
//         <h2 className="text-2xl text-black font-bold text-center mb-6">
//           Create your Account
//         </h2>  
        
//            <form onSubmit={handleSignup} className="space-y-4">

//           <Input
//         type ="text"
//           name="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value) }
//           required
//           startIcon={<img src={assets.mail_icon} className="w-4 h-4 " />}
//         />

         
//         {/* username */}
      
//         <Input
//         type ="text"
//           name="username"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value) }
//           required
//           startIcon={<img src={assets.person_icon} className="w-4 h-4 " />}
//         />
      
     

//          {/* password  */}
         
//         <Input
//           name="password"
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           startIcon={<img src={assets.lock_icon} className="w-4 h-4 " />}
//         />
      

//         <Button
//           type="submit"
//           variant="primary"
//           text="Create Account"
//           fullwidth
//           loading={loading}
//         />

//         </form>


//         <div className="text-center mt-6 text-sm">
//             <span className="text-gray-300">Already have an account?</span>{" "}
              
//               <button
//                 onClick={() => navigate("/signin")}
//                 className="text-blue-600 font-medium hover:underline"
//               >
//                 Sign In
//               </button>
//             </div>

//       </div>
//     </div>
//   );
// }
