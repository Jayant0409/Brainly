import React, { useState, forwardRef } from "react";

export const Input = forwardRef
(
  ({ placeholder, name, value, onChange, type = "text", required, startIcon }, ref) => {

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
      <div className="relative w-full">

        {/* icon */}
        {startIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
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
          className={`w-full px-4 py-2 text-gray-700 bg-transparent border border-slate-300 rounded-md focus:outline-none
          ${startIcon ? "pl-10" : ""}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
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
