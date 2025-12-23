import jwt from "jsonwebtoken"
import User from "../model/user_model.js";

export const generateTokenAndSaveInCookies =async (userId,res) =>{
    // passig user id and secret key from env file
    const token = jwt.sign({userId},process.env.JWT_SECRET_KEY,{
        expiresIn: "10d",
    })

    // saving tokek in cookie by name jwt]
    res.cookie("jwt",token,{
        httpOnly: true,
        secure:false,
        sameSite:"lax",
        path:"/" // so that can be user=d on eveyr path
    });
    // finding user by userid and updating token in database 
    await User.findByIdAndUpdate(userId,{token});
    return token;
};