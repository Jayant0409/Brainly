import { Logo } from "./Logo";
import { SidebarItems } from "./SidebarItems";
import twitterlogo from "../assets/twitter.png";
import youtubeLogo from "../assets/youtube.svg";
import notes from "../assets/notes.png";

export function SideBar() {
 
  return (
    <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-72 bg-white border-r border-gray-100 px-6 pt-8">

      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-4 mb-4">
        Platforms
      </p>

      <SidebarItems title="Twitter" icon={twitterlogo} type = "Twitter"/>
      <SidebarItems title="Youtube" icon={youtubeLogo} type = "Youtube"/>
      <SidebarItems title="Notes" icon={notes} type = "Notes"/>

    </div>
  );
}


// import { Logo } from "./Logo";
// import { SidebarItems } from "./SidebarItems";
// import twitterlogo from "../assets/twitter.png"
// import youtubeLogo from "../assets/youtube.svg"


// export function Sidebar(){
//     return (
//         <div className="h-screen fixed bg-white left-0 top-0 border shadow-xl w-72 pl-4  pt-4  ">
//          <div className="flex gap-2 items-center text-xl font-semibold">
//             <div >
//                <Logo/>
//             </div>
//           Brainly
//          </div>
         
//          <div className="pt-4 pl-6 mt-3">
//             <SidebarItems title ="Twitter" icon = {twitterlogo}/>
//             <SidebarItems title ="Youtube" icon = {youtubeLogo}/>
//          </div>
//         </div>
//     )

// }