import { useContext } from "react";
import { AppContext } from "../context/AppContext";


export function SidebarItems({ icon, title, type }) {

   const { filter ,setfilter } = useContext(AppContext)

  return (
    <div 
    onClick={ () =>setfilter(type)}
     className={`group flex items-center py-3 px-4 rounded-xl cursor-pointer
    ${filter === type ? "bg-blue-100 text-blue-600" : "text-gray-600"} `}> 

{/* //  className="group flex items-center py-3 px-4 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl cursor-pointer transition-all duration-300 ease-in-out */}

     
  
      
      {/* Icon Container */}
      <div  className="pr-4 transition-transform duration-300 group-hover:scale-110">
        <img 
          src={icon} 
          className="w-5 h-5 opacity-80 group-hover:opacity-100" 
          alt={`${title} icon`} 
        />
      </div>

      {/* Title */}
      <div className="font-medium">
        {title}
      </div>
      
    </div>
  );
}



// export function SidebarItems({
//     icon, 
//     title

// }){
//     return <div className="flex py-2  pl-4 text-gray-700 hover:cursor-pointer hover:bg-gray-300 rounded max-w-48 transition-all duration-200" >
        
//          <div className="pr-2  ">                   {/*   change the color of icon */}
//         <img src={icon} className="w-6 h-6"  alt="Logo" />            
//         </div>
//         <div>
//          {title}
//         </div>

//     </div>

// }