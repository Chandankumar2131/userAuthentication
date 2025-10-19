const express =require('express');
const bcrypt = require('bcryptjs')
const User = require('../model/user');
const jwt = require('jsonwebtoken');


exports.signUp = async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword, contactNumber } = req.body;

    // Check for empty fields
    if (!firstName || !lastName || !email || !password || !confirmPassword || !contactNumber) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the fields",
      });
    }

    // Check password match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const user = await User.findOne({email})
    if(user){
         return res.status(400).json({
        success: false,
        message: "user is lready registered please login",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      contactNumber,
    });

    await newUser.save();

    return res.status(200).json({
      success: true,
      message: "User signed up successfully",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error while signing up",
    });
  }
};






exports. logIn = async(req,res)=>{
    try {
        
const{email,password}= req.body

const user = await User.findOne({email})
if(!user){
     return res.status(400).json({
        success: false,
        message: "user is not registered please sign in first",
      });
}

const isMatch = await bcrypt.compare(password,user.password)
if(isMatch){
const payload ={
    email:user.email,
    id:user.id
}
const token = jwt.sign(payload,process.env.JWT_SECRETE,{
    expiresIn:"2h"
})

 const option = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
            }
             
            res.cookie('token', token, option).status(200).json({
                success: true,
                token,
                user,
                message: "Logged in successfully"
            })

}
else{
     return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
}

    } catch (error) {
        console.log(error);
        return res.status(500).json({
          success:false,
          message:"Failed while login"
        })
        
    }
}