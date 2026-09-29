import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export function SidebarItems({ icon, title, type }) {
  const { filter, setfilter } = useContext(AppContext);
  const isActive = filter === type;

  return (
    <div
      onClick={() => setfilter(type)}
      className={`group flex items-center py-2.5 px-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
        isActive
          ? "bg-blue-600 text-white font-semibold shadow-sm shadow-blue-500/30"
          : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
      }`}
    >
      {/* Icon Container */}
      {icon ? (
        <div className="pr-3 transition-transform duration-200 group-hover:scale-110">
          <img
            src={icon}
            className={`w-4 h-4 ${isActive ? "brightness-200" : "opacity-75 group-hover:opacity-100"}`}
            alt={`${title} icon`}
          />
          
        </div>
      ) : (
        <div className="pr-3">
          <svg className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </div>
      )}

      {/* Title */}
      <div className="text-sm font-medium tracking-wide">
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