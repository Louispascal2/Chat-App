import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      isEmail: true
    },
    password: {
      type: String,
      required: true,
      minLength: 6,
      unique: true,
    },
    profilePic: {
      type: String,
      default: "",
    },
  },

  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
