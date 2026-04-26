import { model, Schema } from "mongoose"
import  mongoose  from "mongoose";

const UserSchema = new Schema({
    username: {type: String, Number, required: true, unique: true },
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    verifyOtp: {type: String, default: ''},
    verifyOtpExpireAt: {type: Number, default: 0},
    isAccountVerified: {type: Boolean, default: false},
    resetOtp: {type: String, default: ''},
    resetOtpExpireAt: {type: Number, default:0}
})

const userModel = mongoose.models.User || mongoose.model('User', UserSchema)

export default userModel;