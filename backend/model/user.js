const mongoose =require('mongoose');

const userSchema = new mongoose.Schema({
    firstName:{type:String,require:true},
    lastName:{type:String,require:true},
    email:{type:String,unique:true,},
    password:{type:String},
    contactNumber:{type:String}
})

module.exports= mongoose.model("User",userSchema);