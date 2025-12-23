// Schema of database
import mongoose  from "mongoose";
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },password:{
        type:String,
        required:true,
        select:false
    },token:{
        type:String,
        
    },
});

// Creating model for userschema name User
// dat6abase name is user
const User = mongoose.model("User",userSchema)

export default User