import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/user_model.js";
import bcrypt from "bcryptjs";

export const signup = async (req, res) => {
  const { fullName, email, password } = req.body;

  try {
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields should filled in." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be more than 6" });
    }

    const user = await User.findOne({ email });
    if (user) {
     return res.status(400).json({ message: "Email already exists." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    //Attach a token
    if (newUser) {
      //generate JWT token here
      generateToken(newUser._id, res);
      await newUser.save();

      res.status(200).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        profilePic: newUser.profilePic,
      });
    } else {
      return res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.log("error in signup controller", error.message);
  }
};

export const login = async(req, res) =>{
  const {email, password} = req.body;
  try {
    const user = await User.findOne({email})

    if(!user){
      return res.status(400).json({message: "Invalid credentials"})
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
      return res.status(400).json({message: "Invalid credentials"})
    }

    generateToken(user._id, res);

    const {password: hashedPassword, ...rest} = user._doc

    res.status(200).json({
      ...rest,
    })

  } catch (error) {
    console.log("error in login controller", error)
    res.status(500).json({message: "internal server error"})
  }
}

export const logout = async(req, res) =>{

  try {
    res.cookie("chatapp",  "", {
      maxAge: 0,
    })
    res.status(200).json({message: "Logged out successfully."})
  } catch (error) {
    console.log("error in logout controller", error)
    res.status(500).json({message: "Internal server error"})
  }
}

export const updateProfile = async (req, res) => {
  try {
    const {profilePic} = req.body
    const userId = req.user._id
    
    if(!profilePic){
      return res.status(400).json({message: "ProfilePic is required."})
    }

    const uploadResponse = await cloudinary.uploader.upload(profilePic)
    const updatedUser = await User.findByIdAndUpdate(userId, {profilePic: uploadResponse.secure_url}, {new: true})

    res.status(200).json(updatedUser)
  } catch (error) {
    console.log("Error in updateProfile", error)
    res.status(500).json({message: "Internal server"})
  }
}

export const checkAuth = (req, res)=>{
  try {
    res.status(200).json(req.user)
  } catch (error) {
    console.log("error in checkAuth controller", error)
    res.status(500).json({message:"Internal server error"})
  }
}