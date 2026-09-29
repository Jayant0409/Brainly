import { useContext, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Button from "./Button";
import { Input } from "./Input";
import { CrossIcons } from "../icons/CrossIcons";
import { AppContext } from "../context/AppContext";

const ContentType = {
  Youtube: "youtube",
  Twitter: "twitter",
  Note: "notes"
};

export function CreateContentModal({ open, onClose }) {

  const {backendUrl} = useContext(AppContext);

  const [type, setType] = useState(ContentType.Youtube);

  const titleRef = useRef(null);
  const linkRef = useRef(null);
  const noteRef = useRef(null);

  async function addContent() {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
    const notes = noteRef.current?.value;

    if (!title) {
      toast.error("Title is required");
      return;
    }

    if (type === ContentType.Note && !notes) {
      toast.error("Notes are required");
      return;
    }

    if (type !== ContentType.Note && !link) {
      toast.error("Link is required");
      return;
    }

    const payload = {
      title,
      type
    };

    if (type === ContentType.Note) {
      payload.notes = notes;
    } else {
      payload.link = link;
    }

    try {
      const response = await axios.post(
        `${backendUrl}/api/v1/content`,
        payload,
        {
          withCredentials: true
        }
      );

      if (response.data.success) {
        toast.success(response.data.message || "Content added successfully");
      }

      // Clear inputs
      if (titleRef.current) titleRef.current.value = "";
      if (type === ContentType.Note && noteRef.current) {
        noteRef.current.value = "";
      } else if (linkRef.current) {
        linkRef.current.value = "";
      }

      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add content");
    }
  }

  if (!open) return null;

  return (
    <div className="w-screen h-screen bg-slate-900/60 backdrop-blur-xs fixed left-0 top-0 flex justify-center items-center z-50 p-4">
      <div className="bg-white p-6 md:p-8 rounded-3xl w-full max-w-md shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
        
        {/* Header & Close button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Add New Content</h2>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition cursor-pointer"
          >
            <CrossIcons />
          </button>
        </div>

        {/* Type selection */}
        <div className="mb-5">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
            Content Type
          </label>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setType(ContentType.Youtube)}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                type === ContentType.Youtube
                  ? "bg-red-50 text-red-600 border border-red-200 shadow-xs"
                  : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              <span>▶</span> Youtube
            </button>

            <button
              type="button"
              onClick={() => setType(ContentType.Twitter)}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                type === ContentType.Twitter
                  ? "bg-sky-50 text-sky-600 border border-sky-200 shadow-xs"
                  : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              <span>🐦</span> Twitter
            </button>

            <button
              type="button"
              onClick={() => setType(ContentType.Note)}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                type === ContentType.Note
                  ? "bg-amber-50 text-amber-600 border border-amber-200 shadow-xs"
                  : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              <span>📝</span> Notes
            </button>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
              Title
            </label>
            <Input ref={titleRef} placeholder="Enter a descriptive title..." />
          </div>

          {type === ContentType.Note ? (
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Notes
              </label>
              <textarea
                ref={noteRef}
                placeholder="Write your detailed note here..."
                className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 h-32 resize-none placeholder:text-gray-400 bg-white"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                URL Link
              </label>
              <Input ref={linkRef} placeholder="Paste link URL (e.g. https://...)" />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
          <Button
            onClick={onClose}
            variant="outline"
            text="Cancel"
          />
          <Button
            onClick={addContent}
            variant="primary"
            text="Add Content"
          />
        </div>

      </div>
    </div>
  );
}





// import { useRef, useState } from "react";
// import Button from "./Button";
// import { Input } from "./Input";
// import { CrossIcons } from "../icons/CrossIcons";



// const ContentType = {
//     Youtube: "youtube",  
//     Twitter: "twitter"
// }

// export function CreateContentModal({ open, onClose }) {

//     const [type, setType] = useState(ContentType.Youtube)

//     const titleRef = useRef();
//     const linkRef = useRef();

//     async function addContent() {                                   
//         const link = linkRef.current?.value;

//         await axios.post(`${BACKEND_URL}/api/v1/content`, {
//             link,
//             title,
//             type,
//         }, {
//             headers: {
//                 "Authorization": localStorage.getItem("token")
//             }
//         })

//         onClose();
//     }


//     return <> <div>
//         {open && <div
//             className="w-screen h-screen bg-slate-500/60  left-0 top-0 fixed  flex justify-center">
//             <div className=" flex flex-col justify-center">
//                 <span className="bg-white p-4 rounded-lg opacity-100">
//                     <div className="flex justify-end">
//                         <div onClick={onClose} className="hover:cursor-pointer">
//                             <CrossIcons />
//                         </div>
//                     </div>
//                     <div >
//                         <Input ref={titleRef} placeholder="Title" />
//                         <Input ref={linkRef} placeholder="Input" />
//                     </div>
//                     <div>
//                         <h1>Type</h1>
//                         <div className="flex gap-2 p-2">
//                             <Button text="Youtube" variant={type === ContentType.Youtube ? "primary" : "secondary"} onClick={() => setType(ContentType.Youtube)} ></Button>

//                             <Button text="Twitter" variant={type === ContentType.Twitter ? "primary" : "secondary"} onClick={() => setType(ContentType.Twitter)} ></Button>
//                         </div>
//                     </div>

//                     <div className="flex justify-center m-3">

//                         <Button onClick={addContent} variant="primary" text="Submit" />
//                     </div>

//                 </span>

//             </div>



//         </div>}
//     </div>
//     </>

// }
