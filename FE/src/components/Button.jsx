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
    primary: "bg-purple-600 text-white hover:bg-purple-700",
    secondary: "bg-purple-200 text-purple-700 hover:bg-purple-300"
  };

const defaultStyles =
    "px-6 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition duration-200 hover:scale-105 active:scale-95";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`
        ${variantClasses[variant]}
        ${defaultStyles}
        ${fullwidth ? "w-full" : ""}
        ${loading ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      <div className = " flex items-center gap-2 transition duration-200 group-hover:scale-[0.952]">

        {startIcon && <span>{startIcon}</span>}

        <span className="whitespace-nowrap">
          {loading ? "Loading..." : text}
        </span>

        {endIcon && <span>{endIcon}</span>}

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