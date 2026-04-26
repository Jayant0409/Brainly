import { model, Schema } from "mongoose"
import  mongoose  from "mongoose";

let LinkSchema = new Schema({
    hash:  String,
    userId: {type: mongoose.Types.ObjectId, ref: 'User', required: true,
        unique: true
    }

})

const LinkModel = mongoose.models.Link || mongoose.model("Link",LinkSchema)

export default LinkModel