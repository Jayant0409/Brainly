import userModel from "../models/userModel.js";
import express from "express";

 const getUserData = async (req,res)=> {
  try{

     const userId = req.user.id;  
     
     const user = await userModel.findById(userId)

     if(!user){
        return res.json({
            success: false,
            message: "user not found"
        })
     }

     return res.json({
        success: true,
        userData: {
            username: user.username,
            email: user.email,
            isAccountVerified: user.isAccountVerified
        }
     })

  }
  catch(error){
     
    console.log("this is the error of UserData or Usercontroller route")
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export default getUserData;