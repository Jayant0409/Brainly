import ContentModel from "../models/contentModel.js";
import LinkModel from "../models/linkModel.js";
import userModel from "../models/userModel.js";

// ========================= Generate Random Share Hash =========================
function generateHash(length) {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  let hash = "";

  for (let i = 0; i < length; i++) {
    hash += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return hash;
}

// ========================= Share / Unshare Brain =========================
export const shareLink = async (req, res) => {
  try {
    const { share } = req.body;

    // Validate request
    if (typeof share !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Share must be true or false",
      });
    }

    // ================= Enable Sharing =================
    if (share) {
      // Check if user already has a share link
      const existingLink = await LinkModel.findOne({
        userId: req.user.id,
      });

      // Return existing link
      if (existingLink) {
        return res.json({
          success: true,
          hash: existingLink.hash,
        });
      }

      // Create new share link
      const newLink = await LinkModel.create({
        userId: req.user.id,
        hash: generateHash(10),
      });

      return res.json({
        success: true,
        hash: newLink.hash,
      });
    } 
    
    // ================= Disable Sharing =================
    await LinkModel.deleteOne({
      userId: req.user.id,
    });

    return res.json({
      success: true,
      message: "Share link removed successfully",
    });

  }  catch (error) {
    console.error("Share link error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });  
  }
};

// ========================= View Shared Brain =========================
export const sharedContent = async (req, res) => {
  try {
    const { shareLink } = req.params;

    // Find share link
    const link = await LinkModel.findOne({
      hash: shareLink,
    });

    if (!link) {
      return res.status(404).json({
        success: false,
        message: "Invalid share link",
      });
    }

    // Get user details
    const user = await userModel
      .findById(link.userId)
      .select("username");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Get all content of that user
    const content = await ContentModel.find({
      userId: link.userId,
    }).sort({ createdAt: -1 });

    return res.json({
      success: true,
      username: user.username,
      content,
    });

  } catch (error) {
    console.error("Shared content error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};





// export const shareLink = async (req, res)=> {         // here we are generating a hash (for share link )
//         const share = req.body.share;
    
//         if(share){
                
//             const existingLink = await LinkModel.findOne({
//                 userId: req.user.id
//             })

//             if(existingLink){
//                return  res.json({
//                     hash: existingLink.hash
//                 })
                
//             }

//           await LinkModel.create({
//                 userId: req.userId,
//                 hash: random(10)       // generating a random hash or we can say a link 
//             })
//         }
//         else {
//          await LinkModel.deleteOne({
//                 userId: req.user.id
//             });
//         }
// }