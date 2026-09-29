
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Button from "../components/Button";
import { Cards } from "../components/Cards";
import { CreateContentModal } from "../components/CreateContentModal";
import { SideBar } from "../components/SideBar";

import { PlusIcons } from "../icons/PlusIcons";
import { ShareIcons } from "../icons/ShareIcons";

import { AppContext } from "../context/AppContext";
import { ContentContext } from "../context/ContentContext";


function Dashboard({ openModal, onCloseModal }) {
  const { filter } = useContext(AppContext);
  const { contents, refresh } = useContext(ContentContext);

  // Refresh content when modal closes (after adding content)
  useEffect(() => {
    refresh();
  }, [openModal]);

  const filteredContent = contents.filter((item) => {
    if (filter === "All Content") return true;
    return item.type === filter;
  });

  // Calculate stats based on actual content array
  const totalCount = contents.length;
  const twitterCount = contents.filter((c) => c.type === "Twitter" || c.type === "twitter").length;
  const youtubeCount = contents.filter((c) => c.type === "Youtube" || c.type === "youtube").length;
  const notesCount = contents.filter((c) => c.type === "Notes" || c.type === "notes").length;

  return (
    <div className="p-6 md:p-8 flex-1 w-full overflow-x-hidden">
      {/* Modal */}
      <CreateContentModal
        open={openModal}
        onClose={onCloseModal}
      />

      {/* Top Title Row */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
          Dashboard
        </h1>
        <p className="text-xs md:text-sm text-gray-500 mt-1 font-medium">
          All your important links at one place.
        </p>
      </div>

      {/* Summary Stat Cards Grid (Matches Reference Screenshot) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400">Total Links</p>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">{totalCount}</p>
          </div>
          {/* <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            ⚡
          </div> */}
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400">Youtube</p>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">{youtubeCount}</p>
          </div>
          {/* <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
            ▶
          </div> */}
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400">Twitter / X</p>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">{twitterCount}</p>
          </div>

           {/* <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
             🐦
           </div> */}
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400">Notes</p>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">{notesCount}</p>
          </div>
          {/* <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            📝
          </div> */}
        </div>
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
          {filter}
        </h2>
        <span className="text-xs text-gray-400 font-medium">
          Showing {filteredContent.length} items
        </span>
      </div>

      {/* Content Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {!contents ? (
          <div className="col-span-full p-8 text-center bg-white rounded-2xl border border-gray-100 text-gray-400">
            Loading content...
          </div>
        ) : filteredContent.length > 0 ? (
          filteredContent.map(({ type, link, title, _id, notes, createdAt }) => (
            <div key={_id} className="w-full">
              <Cards
                contentId={_id}
                type={type}
                link={link}
                title={title}
                notes={notes}
                onDelete={refresh}
                createdAt={createdAt}
              />
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-xs">
            <p className="text-gray-500 font-semibold text-base mb-1">No content saved yet</p>
            <p className="text-xs text-gray-400">Click "+ Add Link" above in the top navigation bar to save your first Youtube, Twitter, or Note content.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;





// import { useContext, useEffect, useState } from "react"

// import Button from "../components/Button"
// // import Cards from "../components/Cards"
// import {CreateContentModal} from "../components/CreateContentModal"
// import {SideBar} from "../components/SideBar"

// import { PlusIcons } from "../icons/PlusIcons"
// import { ShareIcons } from "../icons/ShareIcons"

// // import { useContent } from "../hooks/useContent"
// import axios from "axios"

// import { AppContext } from "../context/AppContext"
// import { ContentContext } from "../context/ContentContext"


// function Dashboard() {
//   const [openModel, setOpenModal] = useState(false);
//   const {contents, refresh} =  useContext(ContentContext)

//   const {BACKEND_URL} = useContext(AppContext)

//   useEffect(() => { 
//     refresh()
//   },[openModel])

//   return (<>
//     <div>
//       <SideBar />
//       <div className="p-4 lg:ml-72 min-h-screen bg-slate-100">

//         <CreateContentModal open={openModel} onClose={() => { setOpenModal(false) }} />

//         <div className="flex justify-end gap-3 p-4">

//           <Button text="Add Content" variant="primary" startIcon={<PlusIcons />} onClick={() => setOpenModal(true)}></Button>


//         <Button onClick={ async() => {
//           const response = await axios.post(`${BACKEND_URL}/api/v1/brain/share`, {
//             share: true
//           }, {
//             headers: {
//               "Authorization": localStorage.getItem("token")
//             }
//           });
//           const shareUrl = `http://localhost:5173/share/${response.data.hash}`;
//           alert(shareUrl)
//         }} text="Share Brain" variant="secondary" startIcon={<ShareIcons />} ></Button>      {/*    // sending request to share endpoint for share url */}
//         </div>

//         <div className="flex gap-4 flex-wrap">
         
//          { contents.map( ({type, link, title} ) => <Cards
//           type = {type} 
//           link= {link} 
//           title={title} 
//           /> )}
          
         
//         </div>

//       </div>
//     </div>

//   </>
//   )
// }

// export default Dashboard
