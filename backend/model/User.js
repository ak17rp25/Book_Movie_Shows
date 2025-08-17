const mongoose = require("mongoose");

//isAdmin
//timestamps -> when user created
const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    mobileno: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);


//get //post
