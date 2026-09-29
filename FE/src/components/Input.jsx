import React, { useState, forwardRef } from "react";

export const Input = forwardRef(
  ({ placeholder, name, value, onChange, type = "text", required, startIcon }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    return (
      <div className="relative w-full">
        {/* Icon */}
        {startIcon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 flex items-center justify-center">
            {startIcon}
          </span>
        )}

        <input
          ref={ref}
          name={name}
          value={value}
          onChange={onChange}
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          required={required}
          className={`w-full py-2.5 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg transition duration-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 ${
            startIcon ? "pl-10 pr-4" : "px-4"
          } ${isPassword ? "pr-12" : ""}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 hover:text-gray-700"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
    );
  }
);







// import React, { useState } from "react";

// export const Input =({ placeholder, name, value, onChange, type = "text", required, startIcon}) => {

//   const [showPassword, setShowPassword] = useState("false");

//     const isPassword = type === "password"

//     return (
//       <div className="relative w-full ">

//       {/* icon */}
//       {startIcon && (
//         <span className="absolute left-3 top-1/2 -translate-y-1/2">
//           {startIcon}
//         </span>
//       )}

//         <input
//           name={name}
//           value={value}
//           onChange={onChange}
//           type={isPassword && showPassword ? "text": type }
//           placeholder={placeholder}
//           required={required}
//            className={`w-full px-4 py-2  text-gray-700 bg-transparent border border-slate-300 rounded-md focus:outline-none
//         ${startIcon ? "pl-10" : ""}`}
//         />

//         {isPassword && (
//           <button type="button"
//            onClick={()=>setShowPassword(!showPassword)}
//            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
//             {showPassword ? "Hide" : "Show"}
//           </button>
//         )}

//       </div>
//     );
//   }
