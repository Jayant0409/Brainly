
import ContentModel from "../models/contentModel.js";   // Mongoose content model




export const content = async (req, res) => {
  try {
    // Destructure data from body
    const { title, link, fileUrl, notes, type, isPublic, tags } = req.body;

    // -------- Basic validation --------
    if (!title || !type) {
      return res.status(400).json({
        success: false,
        message: "Title and type are required",
      });
    }

    if (type === "note" && !notes) {
     return res.status(400).json({
    success: false,
    message: "Notes content required",
  });
} 

    // Ensure at least ONE content source exists
    if (!link && !fileUrl && !notes) {
      return res.status(400).json({
        success: false,
        message: "Provide link, fileUrl, or notes",
      });
    }

    // -------- Create content --------
    const newContent = await ContentModel.create({
      title,
      link: link || "",
      fileUrl: fileUrl || "",
      notes: notes || "",
      type,
      isPublic: isPublic,
      userId: req.user.id,          // from auth middleware
      tags: tags || []             // optional
    });

    return res.status(201).json({
      success: true,
      message: "Content added successfully",
      data: newContent
    });

  } catch (error) {
    console.error("Content creation error:", error.message)

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const getcontent = async (req, res) => {
  try {
    const userId = req.user.id;

    const content = await ContentModel.find({ userId })
      .populate("userId", "username")   // get only username
      .sort({ createdAt: -1 });         // newest first

    res.json({
      success: true,
      content
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};



export const deleteContent = async (req, res) => {
  try {
    const { contentId } = req.params;   // or req.params.contentId
                                      //  const { id } = req.params;

    // -------- Validate input --------
    if (!contentId) {
      return res.status(400).json({
        success: false,
        message: "Content ID is required",
      });
    }

    // -------- Delete only if belongs to logged-in user --------
    const result = await ContentModel.deleteOne({
      _id: contentId,
      userId: req.user.id,
    });

    // -------- Check if anything deleted --------
    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Content not found or not authorized",
      });
    }

    return res.json({
      success: true,
      message: "Content deleted successfully",
    });

  } catch (e) {
    console.log("this is the error of DeleteContent :", e.message);

    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};


// const notes = async (req, res)=>{

//   try{
//   const {title, content} = req.body

//   const note = await ContentModel.create({
//     title,
//     content,
//     userId: req.user.id
//   })

//   res.json({
//     success: true,
//     message: "Notes created successfully",
//     data: note
//   })  

// } catch(e){

//   res.status(500).json({
//     success: false,
//     message: e.message
//   })
// }

// const getNotes = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const notes = await ContentModel.find({userId, type: "note"})
//       .populate("userId", "username")
//       .sort({ createdAt: -1 });

// }
// }






// export const deleteContent = async (req, res)=> {

//     const contentId = req.body.contentId;
// try{
//    await ContentModel.deleteOne({
//         _id: contentId,
//         userId: req.user.id 
//    })
// }

// catch(e){
//     console.log("This is the error from deleteContent ", e)
//     res.status(500).json({ 
//       success: false,
//       message: e.message
//     })
// }

// res.json({
//       success: true,
//       message: "selected content is deleted"
//    })

// }














// export const getcontent = async (req, res)=> {
//        const userId = req.userId;
//        console.log(userId)
//        const content = await ContentModel.find({
//         userId: userId
//        }).populate("userId","username")      //  if we use "userId" only inside the populate then it will give both username and password of user, if we also write "usernme" inside the populate then it provide only USERNAME  of user that is signed in.
//        console.log(content)

//        res.json({
//         content
//        })

// }

