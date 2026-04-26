import ContentModel from "../models/contentModel.js";
import LinkModel from "../models/linkModel.js";   // Mongoose model for storing share links
import userModel from "../models/userModel.js";


// ======================= SHARE / UNSHARE LINK =======================
export const shareLink = async (req, res) => {
  try {

    // 'share' decides whether user wants to ENABLE or DISABLE sharing
    // share = true  → generate / get share link
    // share = false → remove share link
    const { share } = req.body;


    // ======================= ENABLE SHARING =======================
    if (share) {

      // Check if user already has a share link
      // (Because userId is unique → only one link per user)
      const existingLink = await LinkModel.findOne({
        userId: req.user.id
      });

      // If link already exists → return same hash (no new link created)
      if (existingLink) {
        return res.json({ hash: existingLink.hash });
      }

      // If no link exists → create a new share link
      const newLink = await LinkModel.create({
        userId: req.user.id,    // Owner of this share link
        hash: random(10),        // Generate random string (used in URL)
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
      });

      // Send generated hash back to frontend
      // Frontend will use it like:  yourapp.com/share/<hash>
      return res.json({ hash: newLink.hash });
    } 


    // ======================= DISABLE SHARING =======================
    else {

      // Delete share link of this user → public link becomes invalid
      await LinkModel.deleteOne({
        userId: req.user.id
      });

      return res.json({
        success: true,
        message: "Share link removed"
      });
    }

  } 
  catch (error) {

    // If any error occurs → send server error response
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


 function random(len){
    let options = "dskjfhnbvmbfsdmfbvbdks12345"
    let length = options.length
    let ans = ""

    for (let i = 0; i < len; i++) {
        ans += options[Math.floor(Math.random() * length)];
        
    }
    return ans
}

export default random


export const sharedContent = async (req, res) => {
  try {
    // Get hash from URL
    const hash = req.params.shareLink;

    // Find share link in DB
    const link = await LinkModel.findOne({ hash });

    // If hash invalid → link not found
    if (!link) {
      return res.status(404).json({
        success: false,
        message: "Invalid or expired share link"
      });
    }

    
    // ---------- Check expiry ----------
    if (link.expiresAt && link.expiresAt < new Date()) {
      return res.status(410).json({
        success: false,
        message: "Share link expired"
      });
    }


    // ---------- Increase view counter ----------
    link.views += 1;
    await link.save();



    // Get only public content of that user
    const content = await ContentModel.find({
      userId: link.userId,
      isPublic: true
    }).sort({ createdAt: -1 });

    // Get user details
    const user = await userModel.findById(link.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Send public content
    res.json({
      success: true,
      username: user.username,
       views: link.views,
      content
    });

  } catch (error) {
console.log("this is the error from shared content")
    res.status(500).json({
      success: false,
      message: error.message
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