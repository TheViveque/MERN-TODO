import User from "../model/user_model.js";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { generateTokenAndSaveInCookies } from "../jwt/token.js";
// Validation
const userSchema = z.object({
  email: z.string().email({ message: "Invalid email format" }),

  username: z
    .string()
    .min(3, { message: "Username must be of atleast 3 characters" }),
  password: z.string().min(6, { message: "Password atleast 6 charcters long" }),
});

export const register = async (req, res) => {
  try {
    const { email, username, password } = req.body; //ovbject distructuring
    // or
    // const email = req.body.email

    // ------------------zod Validation code-----------------------
    if (!email || !username || !password) {
      return res.status(400).json({ errors: "All fields are requires" });
    }
    const validation = userSchema.safeParse({ email, username, password });
    if (!validation.success) {
      const errorMessage = validation.error.issues.map((err) => err.message);
      return res.status(400).json({ errors: errorMessage });
    }
    // ------------------------------------------------------------------------

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ errors: "User already registred..." });
    }

    const hashPassword = await bcrypt.hash(password, 10); // it will take 10 sec to encrypt

    const newUser = new User({ email, username, password: hashPassword }); //passing hashpassword
    await newUser.save();
    if (newUser) {
      // whenever user signup token gets generated
      const token = await generateTokenAndSaveInCookies(newUser._id, res);
      res
        .status(201)
        .json({ message: "User registered successfully", newUser, token });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error registring email.." });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required..." });
    }
    //getting email and password from database to ciompare
    const user = await User.findOne({ email }).select("+password");

    // if email or the password is not same
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ errors: "Invalid email or password..." });
    }
    // if all above logic is false then this one will run
    const token = await generateTokenAndSaveInCookies(user._id, res);
    res.status(200).json({ message: "User logged in successfully", user,token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error logging user.." });
  }
};

export const logout = (req, res) => {
  try {
    // clearing token to make not authenticated
    res.clearCookie("jwt",{
        path:"/",
    });
    res.status(200).json({ message: "User logged out successfully"});
    
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error logging out user.." });
  }
};
