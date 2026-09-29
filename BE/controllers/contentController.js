
import ContentModel from "../models/contentModel.js";   // Mongoose content model



// ========================= Create Content =========================
export const content = async (req, res) => {
  try {
    // Get data from request body
    const { title, link, fileUrl, notes, type } = req.body;

    // -------- Basic Validation --------
    if (!title || !type) {
      return res.status(400).json({
        success: false,
        message: "Title and type are required",
      });
    }

    // Notes are required if type is "note"
    if (type === "note" && !notes) {
      return res.status(400).json({
        success: false,
        message: "Notes content is required",
      });
    }

    // At least one content source must exist

    if (!link && !fileUrl && !notes) {
      return res.status(400).json({
        success: false,
        message: "Provide a link, file URL, or notes",
      });
    }
            // ----- works same to check type and link ------ 
//     if (
//     ["youtube", "twitter", "article", "image", "document"].includes(type)
//     && !link
// ) {
//     return res.status(400).json({
//         success: false,
//         message: "Link is required"
//     });
//}

    // -------- Create Content --------
    const newContent = await ContentModel.create({
      title,
      link: link || "",
      fileUrl: fileUrl || "",
      notes: notes || "",
      type,
      userId: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Content added successfully",
      data: newContent,
    });

  } catch (error) {
    console.error("Content creation error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ========================= Get Content =========================
export const getcontent = async (req, res) => {
  try {
    const userId = req.user.id;

    const content = await ContentModel.find({ userId })
      .populate("userId", "username")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      content,
    });

  } catch (error) {
    console.error("Get content error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// ========================= Delete Content =========================

export const deleteContent = async (req, res) => {
  try {
    const { contentId } = req.params;

    // Validate Content ID
    if (!contentId) {
      return res.status(400).json({
        success: false,
        message: "Content ID is required",
      });
    }

    // Delete only logged-in user's content
    const result = await ContentModel.deleteOne({
      _id: contentId,
      userId: req.user.id,
    });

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

  } catch (error) {
    console.error("Delete content error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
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

