import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const User = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true, // Remove leading and trailing whitespace
      minLength: 3, // Minimum length for username
      maxLength: 30, // Maximum length for username
    },
    password: {
      type: String,
      required: true,
      minLength: 6, // Minimum length for password
      maxLength: 128, // Maximum length for password
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true, // Remove leading and trailing whitespace
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  },
);

// before saving the user, hash the password
User.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

export default mongoose.model("User", User);
