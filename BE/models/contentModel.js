import { model, Schema } from "mongoose"
import  mongoose  from "mongoose";

// let ContentSchema = new Schema({
//     title:  String,
//     link:  String,
//     type: String,
//     tags: [{type: mongoose.Types.ObjectId, ref: 'Tag' }],            // review what are the tags
//     userId: {type: mongoose.Types.ObjectId, ref: 'User', required: true}

// })

//  const ContentModel =  mongoose.models.Content || mongoose.model("Content",ContentSchema)

// export default ContentModel;



let ContentSchema = new Schema({
  title: {
    type: String,
    required: true,          // content must have title
    trim: true
  },

  link: {
    type: String,
               // content must have link/url
  },

type: {
  type: String,
  required: true,                // e.g. "video", "article", "tweet"
  enum: {                        // optional but good
    values: ["video", "article", "image", "tweet", "Twitter", "Youtube", "Note", "Notes", "document"],              
    message: "{VALUE} is not a valid content type"
  }
},

 isPublic: {
  type: Boolean,
  default: true
},


  notes: {
    type: String,          // Text note / markdown / long content
  required: false
  },

  fileUrl: {
  type: String,       // URL of uploaded file (Cloudinary / S3 / local)
  match: [/^https?:\/\/.+\..+/, "Please use valid URL"],
  required: false
},


  tags: [{
    type: mongoose.Types.ObjectId,
    ref: "Tag"
  }],                         // not required (content can exist without tags)

  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true            // MUST know which user created content
  }
}, { timestamps: true });

const ContentModel =  mongoose.models.Content || mongoose.model("Content",ContentSchema)

export default ContentModel;