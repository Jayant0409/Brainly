import { useContext, useRef, useState } from "react";
import axios from "axios";
import Button from "./Button";
import { Input } from "./Input";
import { CrossIcons } from "../icons/CrossIcons";
import { AppContext } from "../context/AppContext";

const ContentType = {
  Youtube: "Youtube",
  Twitter: "Twitter",
  Note: "Notes"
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
      console.log("i am the error of Create content modal title")
      alert("Title is required");
      return;
    }

      if (type == ContentType.Note && !notes) {
      console.log("i am the error of Create content modal Note")
      alert("Notes are required");
      return;
    }

      if (type !== ContentType.Note && !link) {
      console.log("i am the error of Create content modal Link")
      alert("Link is required");
      return;
    }


    const payload = {
      title,
      type
    }

    if(type === ContentType.Note) {
      payload.notes = notes;
    } else {
      payload.link = link;
    }


    try {

      await axios.post(
        `${backendUrl}/api/v1/content`,
          payload,
        {
          withCredentials: true
        }
      );

      // Clear inputs (optional but good UX)
    titleRef.current.value = "";
    if (type === ContentType.Note) {
      noteRef.current.value = "";
    } else {
      linkRef.current.value = "";
    }

      onClose();

    } catch (error) {
       console.log("i am the error of Create content modal EXCEPTION")
      console.error("Failed to add content");
    }
  }

  if (!open) return null;

  return (
    <div className="w-screen h-screen bg-black/50 fixed left-0 top-0 flex justify-center items-center">

      <div className="bg-white p-6 rounded-xl w-96">

        {/* Close button */}
        <div className="flex justify-end">
          <div onClick={onClose} className="cursor-pointer hover:shadow">
            <CrossIcons />
          </div>
        </div>


        <div className="flex justify-center text-xl font-medium"> Add your new Content </div>


        {/* Type selection */}
        <div className="mt-3">
          <h2 className="font-semibold">Type</h2>

          <div className="flex gap-3 mt-1">
            <Button
              text="Youtube"
              variant={type === ContentType.Youtube ? "primary" : "secondary"}
              onClick={() => setType(ContentType.Youtube)}
            />

            <Button
              text="Twitter"
              variant={type === ContentType.Twitter ? "primary" : "secondary"}
              onClick={() => setType(ContentType.Twitter)}
            />

            <Button
              text="Notes"
              variant = {type === ContentType.Note ? "primary" : "secondary"}
              onClick = {()=> setType(ContentType.Note)}
              />

          </div>
        </div>


        {/* Inputs */}
        <div className="flex flex-col gap-3 mt-4">
          <Input ref={titleRef} placeholder="Title" />

          {type === ContentType.Note ? ( 
            <textarea ref={noteRef} 
            placeholder="Write your note here..." 
            className="border border-gray-300 rounded-md p-2 h-32 resize-none" />
            ) : (

              <Input ref={linkRef} placeholder="Link" />

            ) }

         
        </div>

       
        {/* Submit */}
        <div className="flex justify-center mt-5">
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
