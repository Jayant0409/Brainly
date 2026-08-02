
import { useContext, useEffect, useState } from "react";
import axios from "axios";

import Button from "../components/Button";
import { Cards } from "../components/Cards";
import { CreateContentModal } from "../components/CreateContentModal";
import { SideBar } from "../components/SideBar";

import { PlusIcons } from "../icons/PlusIcons";
import { ShareIcons } from "../icons/ShareIcons";

import { AppContext } from "../context/AppContext";
import { ContentContext } from "../context/ContentContext";


function Dashboard() {
  const { filter } = useContext(AppContext);

  const [openModal, setOpenModal] = useState(false);

  const { contents, refresh } = useContext(ContentContext);
  const { backendUrl } = useContext(AppContext);


  // Refresh content when modal closes (after adding content)
  useEffect(() => {
    refresh();
  }, [openModal]);

  const filteredContent = contents.filter(item => {
     console.log(item.type, filter);
  if (filter === "All Content") return true;
  return item.type === filter;
});

// console.log("FILTER:", filter);
// console.log("CONTENT TYPES:", contents.map(c => c.type));
  // Share Brain handler
  const handleShareBrain = async () => {
    try {

      const response = await axios.post(
        `${backendUrl}/api/v1/brain/share`,
        { share: true },
        {
         withCredentials: true
        }
      );

      const shareUrl = `http://localhost:5173/api/v1/brain/${response.data.hash}`;

      alert(shareUrl);

    } catch (error) {
      console.error("Failed to share brain");
    }
  };


  return (<>

    <div className="flex">

      {/* Sidebar */}
      <SideBar />

      {/* Main Content */}
      <div className="p-4 lg:ml-72 pt-16 min-h-screen bg-slate-100 w-full">

        {/* Modal */}
        <CreateContentModal
          open={openModal}
          onClose={() => setOpenModal(false)}
        />

      <div className="flex justify-between items-center p-4">

      <h1 className="text-3xl font-semibold text-gray-700 border-l-4 border-indigo-500 pl-3">
                  {filter}
      </h1>

        {/* Action Buttons */}
        <div className="flex  gap-3 p-4">

          <Button
            text="Add Content"
            variant="primary"
            startIcon={<PlusIcons />}
            onClick={() => setOpenModal(true)}
          />

          <Button
            text="Share Brain"
            variant="secondary"
            startIcon={<ShareIcons />}
            onClick={handleShareBrain}
          />

          </div>

      </div>

<div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4">

  {!contents ? (
    <p>No content found or loading...</p>
  ) : filteredContent.length > 0 ? (
    filteredContent.map(({ type, link, title, _id, notes, createdAt }) => (
      <div
        key={_id}
        className="mb-4 break-inside-avoid-column"
      >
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
    <p className="text-gray-600">No content found ?</p>
  )}

</div>

      </div>

    </div>
    </>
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
