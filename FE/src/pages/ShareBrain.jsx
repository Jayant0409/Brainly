import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Cards } from "../components/Cards";
import { AppContext } from "../context/AppContext";


function ShareBrain() {
  const { hash } = useParams();
  const { backendUrl } = useContext(AppContext);

  const [content, setContent] = useState([]);
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSharedBrain = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/v1/brain/${hash}`
        );

        console.log("Shared Brain:", response.data);

        setContent(response.data.content);
        setUsername(response.data.username);
      } catch (error) {
        console.error("Error fetching shared brain:", error);
        setError("Unable to load shared brain.");
      } finally {
        setLoading(false);
      }
    };

    fetchSharedBrain();
  }, [hash]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">Loading shared brain...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            {username}'s Brain
          </h1>

          <p className="text-gray-500 mt-1">
            Shared Brain Content
          </p>
        </div>

        {/* Content */}
        {content.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

            {content.map((item) => (
              <Cards
                key={item._id}
                contentId={item._id}
                type={item.type}
                link={item.link}
                title={item.title}
                notes={item.notes}
                createdAt={item.createdAt}
                isShared={true}
              />
            ))}

          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center">
            <p className="text-gray-500">
              No content found.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default ShareBrain;








// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams } from "react-router-dom";
// import { Cards } from "../components/Cards";

// export default function ShareBrain() {

//   const { hash } = useParams();

//   const [content, setContent] = useState([]);
//   const [username, setUsername] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {

//     const fetchSharedBrain = async () => {

//       try {

//         const response = await axios.get(
//           `http://localhost:3000/api/v1/brain/${hash}`
//         );

//         console.log(response.data);

//         setContent(response.data.content);
//         setUsername(response.data.username);

//       } catch (error) {

//         console.error("Error fetching shared brain:", error);

//       } finally {

//         setLoading(false);

//       }

//     };

//     fetchSharedBrain();

//   }, [hash]);


//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         Loading...
//       </div>
//     );
//   }


//   return (
//     <div className="min-h-screen bg-gray-100 p-8">

//       <div className="max-w-7xl mx-auto">

//         <h1 className="text-3xl font-bold">
//           {username}'s Brain
//         </h1>

//         <p className="text-gray-500 mb-8">
//           Shared Content
//         </p>


//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

//           {content.map((item) => (

//             <Cards
//               key={item._id}
//               contentId={item._id}
//               type={item.type}
//               link={item.link}
//               title={item.title}
//               notes={item.notes}
//               createdAt={item.createdAt}
//             />

//           ))}

//         </div>

//       </div>

//     </div>
//   );
// }