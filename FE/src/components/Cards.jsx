
import { useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Tweet } from 'react-tweet';

import { AppContext } from "../context/AppContext";

import youtubeLogo from "../assets/youtube.svg";
import twitterLogo from "../assets/twitter.png";

import { ShareIcons } from "../icons/ShareIcons";
import { DeleteIcon } from "../icons/DeleteIcon";

export function Cards({ link, title, notes, type, contentId, onDelete, createdAt, isShared=false }) {

  const { backendUrl } = useContext(AppContext);

  async function deleteContent() {
    try {
      const response = await axios.delete(`${backendUrl}/api/v1/delete/${contentId}`, {
        withCredentials: true
      });

      if (response.data.success) {
        toast.success(response.data.message || "Content deleted successfully");
        onDelete();
      } else {
        toast.error(response.data.message || "Failed to delete content");
      }
    } catch (err) {
      console.log("Delete failed", err);
      toast.error(err.response?.data?.message || "Failed to delete content");
    }
  }

  // Choose badge color based on content type
  const getTypeBadge = () => {
    if (type === "Youtube" || type === "youtube") {
      return (
        <span className="px-2.5 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold border border-red-100 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Youtube
        </span>
      );
    }
    if (type === "Twitter" || type === "twitter") {
      return (
        <span className="px-2.5 py-1 bg-sky-50 text-sky-600 rounded-full text-xs font-semibold border border-sky-100 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span> Twitter
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-semibold border border-amber-100 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Notes
      </span>
    );
  };

  return (
    <div className="p-5 bg-white border border-gray-100 w-full min-w-[280px] max-w-sm min-h-[220px] flex flex-col justify-between rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 group">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-3 gap-2">
        <div className="flex flex-col gap-1.5">
          {getTypeBadge()}
          <h3 className="font-bold text-gray-800 text-base line-clamp-1 group-hover:text-blue-600 transition">
            {title}
          </h3>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
              title="Open link"
            >
              {/* <ShareIcons /> */}
            </a>
          )}


         {!isShared && (
           <button
             onClick={deleteContent}
             className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
             title="Delete item"
           >
             <DeleteIcon />
          </button>
         )}
        </div>
      </div>

      {/* Content Area */}
      <div className="my-2 flex-1 overflow-hidden rounded-xl bg-gray-50/50 p-1">
        {(type === "Youtube" || type === "youtube") && link && (
          <iframe
            className="w-full rounded-xl aspect-video"
            src={
              link.includes("youtu.be")
                ? `https://www.youtube.com/embed/${link.split("youtu.be/")[1].split("?")[0]}`
                : link.replace("watch?v=", "embed/").split("&")[0]
            }
            title="YouTube video"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        )}

        {(type === "Twitter" || type === "twitter") && link && (
          <blockquote className="twitter-tweet text-xs max-h-48 overflow-y-auto">
            <a href={link.replace("x.com", "twitter.com")}></a>
          </blockquote>
        )}

        {(type === "Notes" || type === "note" || !link) && (
          <div className="p-3 text-sm text-gray-600 overflow-y-auto max-h-36 whitespace-pre-wrap break-words leading-relaxed font-normal">
            {notes || "No notes attached."}
          </div>
        )}
      </div>

      {/* Footer - Date */}
      <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400 font-medium">
        <span>Added {createdAt ? new Date(createdAt).toLocaleDateString("en-GB") : "Recently"}</span>
      </div>
    </div>
  );
}

// https://x.com/kipupwidanshika/status/2032516137959960902?s=20




// import { use, useContext } from "react"
// import axios from "axios"
// import { AppContext } from "../context/AppContext"



// export function Cards({link,title, type }) {
  
//     const {BACKEND_URL} = useContext(AppContext)

//     async function deleteContent(){

//         await axios.delete(`${BACKEND_URL}/api/v1/content`, {
//             contentId
//         }, {withCredientials : true
//         } 
//     )
//     }

//     return <div>
//         <div className="p-4 bg-white border border-gray-300 max-w-72  min-h-48 min-w-72 rounded-xl">
//             <div className="flex justify-between ">
//                 <div className="flex items-center text-md" >
//                     <div className="text-gray-500 pr-2">
//                         <DocsIcon/>
//                     </div>
//                    <div className="font-semibold">
//                     {title}
//                     </div> 
//                 </div>
//                 <div className="flex items-center">
//                     <div className="pr-2 text-gray-500">
//                         <a href = "" target="_blank">
//                         <ShareIcon />
//                         </a>
//                     </div>
//                     <div onClick={deleteContent} className="text-gray-500">
//                         <DeleteIcon/>
//                     </div>
//                 </div>
//             </div>

//             <div className="pt-3 rounded-xl ">
//          {type === "youtube" &&  <iframe className="w-full rounded-xl" width="560" height="315" src={
//     link.includes("youtu.be")
//       ? `https://www.youtube.com/embed/${link.split("youtu.be/")[1].split("?")[0]}`
//       : link.replace("watch?v=", "embed/").split("&")[0]
//   }
//   title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe> }
           
//          {type === "twitter" && <blockquote className ="twitter-tweet ">
//               <a href = {link.replace("x.com","twitter.com")}></a> 
//               </blockquote> }
            
//             </div>
//         </div>
//     </div>

// }
