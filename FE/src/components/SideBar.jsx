import { Logo } from "./Logo";
import { SidebarItems } from "./SidebarItems";
import twitterlogo from "../assets/twitter.png";
import youtubeLogo from "../assets/youtube.svg";
import notes from "../assets/notes.png";

export function SideBar() {
  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-[#1a233a] border-r border-slate-800 text-slate-300 px-4 pt-5 flex flex-col justify-between z-40">
      <div className="space-y-6">
        {/* Brand Logo Header at Top of Sidebar */}
        <div className="flex items-center gap-2.5 px-3 py-2 text-xl font-bold text-white border-b border-slate-800/80 pb-4">
          <div className="p-1.5 bg-blue-600 rounded-xl text-white shadow-sm shadow-blue-500/30">
            <Logo />
          </div>
          <span className="tracking-tight font-extrabold text-white">Brainly</span>
        </div>

        {/* Main Navigation */}
        <div>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-3">
            Navigation
          </p>
          <div className="space-y-1">
            <SidebarItems title="All Content" type="All Content" />
          </div>
        </div>

        {/* Platforms Filter Section */}
        <div>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-3">
            Platforms
          </p>

          <div className="space-y-1">
            <SidebarItems title="Twitter" icon={twitterlogo} type="twitter" />
            <SidebarItems title="Youtube" icon={youtubeLogo} type="youtube" />
            <SidebarItems title="Notes" icon={notes} type="notes" />
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="pb-6 px-3 border-t border-slate-800/60 pt-4">
        <p className="text-xs text-slate-400 font-medium">Brainly Workspace</p>
        <p className="text-[10px] text-slate-400">Organize your second brain</p>
      </div>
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