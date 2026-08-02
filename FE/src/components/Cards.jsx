
import { useContext } from "react";
import axios from "axios";
import { Tweet } from 'react-tweet';

import { AppContext } from "../context/AppContext";

import youtubeLogo from "../assets/youtube.svg";
import twitterLogo from "../assets/twitter.png";

import { ShareIcons } from "../icons/ShareIcons";
import { DeleteIcon } from "../icons/DeleteIcon";

export function Cards({ link, title, notes, type, contentId, onDelete, createdAt }) {

  const { backendUrl } = useContext(AppContext);

  async function deleteContent() {
    try {
      await axios.delete(`${backendUrl}/api/v1/delete/${contentId}`, {
        withCredentials: true
      });

     onDelete();
    } catch (err) {
      console.log("Delete failed");
    }
  }

  // Choose icon based on content type
  const getIcon = () => {
    if (type === "Youtube") return youtubeLogo;
    if (type === "Twitter") return twitterLogo;
    return null;
  };

return (
    // Added: h-[450px], flex, flex-col
    <div className="p-4 bg-white border border-gray-200 w-72 min-h-48 flex flex-col justify-between rounded-xl shadow-sm overflow-hidden">

      {/* Header - Fixed height */}
      <div className="flex justify-between items-center h-8 shrink-0">
        <div className="flex items-center text-md">
          <div className="pr-2">
            {getIcon() && <img src={getIcon()} className="w-5 h-5" />}
          </div>
          <div className="font-semibold truncate w-40">
            {title}
          </div>
        </div>

        <div className="flex items-center">
          <div className="pr-2 text-gray-500">
            <a href={link} target="_blank" rel="noreferrer">
              <ShareIcons />
            </a>
          </div>
          <div onClick={deleteContent} className="text-gray-500 cursor-pointer">
            <DeleteIcon />
          </div>
        </div>
      </div>

      {/* Content Area - Scrollable */}
      <div className="pt-3 flex-1 overflow-auto rounded-xl" >
        {type === "Youtube" && (
          <iframe
            className="w-full rounded-xl"
            height="200"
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

        {/* Twitter */}

         {type === "Twitter" && (
          <blockquote className="twitter-tweet">
            <a href={link.replace("x.com", "twitter.com")}></a>
          </blockquote>
        )}

        {type === "Notes" && (
            <div className="text-left text-gray-700 overflow-auto h-full whitespace-pre-wrap break-words">
            
            {notes}
    
        </div>
        )}

      </div>

         {/* Footer - Date */}
<div className="flex justify-start mt-4 bottom-0">
  <p className="text text-gray-400">
    Added on {new Date(createdAt).toLocaleDateString("en-GB")}
  </p>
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
