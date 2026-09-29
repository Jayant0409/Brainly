import React from "react";

const Button = ({
  type = "button",
  onClick,
  variant = "primary",
  text,
  startIcon,
  endIcon,
  fullwidth,
  loading = false
}) => {
  const variantClasses = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20",
    secondary: "bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200",
    outline: "bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-sm"
  };

  const defaultStyles =
    "px-5 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`
        ${variantClasses[variant] || variantClasses.primary}
        ${defaultStyles}
        ${fullwidth ? "w-full" : ""}
        ${loading ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      <div className="flex items-center justify-center gap-2">
        {startIcon && <span className="flex items-center">{startIcon}</span>}

        <span className="whitespace-nowrap font-medium">
          {loading ? "Loading..." : text}
        </span>

        {endIcon && <span className="flex items-center">{endIcon}</span>}
      </div>
    </button>
  );
};

export default Button;




// import React from "react";

// const Button = ({
//   type = "button",
//   onClick,
//   variant = "primary",
//   text,
//   startIcon,
//   endIcon,
//   fullwidth,
//   loading = false
// }) => {

//   const variantClasses = {
//     primary: "bg-purple-600 text-white hover:bg-purple-700",
//     secondary: "bg-purple-200 text-purple-700 hover:bg-purple-300"
//   };

//   const defaultStyles =
//     "px-6 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition duration-300  ";

//   return (
//     <button
//       type={type}
//       onClick={onClick}
//       disabled={loading}
//       className={`
//         ${variantClasses[variant]}
//         ${defaultStyles}
//         ${fullwidth ? "w-full" : ""}
//         ${loading ? "opacity-50 cursor-not-allowed" : ""}
//       `}
//     >
//       {startIcon && <span>{startIcon}</span>}

//       {loading ? "Loading..." : text}

//       {endIcon && <span>{endIcon}</span>}
//     </button>
//   );
// };

// export default Button;









// // const Button = ({
// //     type,
// //     onClick,
// //     variant,
// //     text,
// //     startIcon,
// //     endIcon,
// //     fullwidth,
// //     loading= false

// // }) => {


// //     const variantClasses = {
// //     "primary": "bg-purple-600 text-white transition duration-300 hover:scale-105",
// //     "secondary": "bg-purple-200 text-purple-400 transition duration-300 hover:scale-105"

// // }

// // const defaultStyles = "px-6 py-2 rounded-md font-normal flex items-center"

// //   return (

// //      <button onClick={onClick} type = {type} className={`${variantClasses[variant]} ${defaultStyles} ${fullwidth ? "   w-full flex justify-center items-center " : " "} ${loading ? "opacity-45" : ""}`} > 
// //     <div className=""> {startIcon} </div>
// //     {text}</button>
   
// //   )
// // }

// // export default Button