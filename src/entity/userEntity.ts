import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    isActive: { type: String },
  },
  { timestamps: true },
);

export const UserEntity = mongoose.model("users", userSchema);
