import {  Schema } from "mongoose"
import  mongoose  from "mongoose";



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
    values: ["video", "article", "image", "tweet", "twitter", "youtube", "note", "notes", "document"],              
    message: "{VALUE} is not a valid content type"
  }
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

  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true            // MUST know which user created content
  }
}, { timestamps: true });

const ContentModel =  mongoose.models.Content || mongoose.model("Content",ContentSchema)

export default ContentModel;