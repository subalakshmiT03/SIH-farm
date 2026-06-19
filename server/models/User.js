const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    farmName: String,
    place: String,
    password: String,
    farmType: { type: String, enum: ["pig", "poultry"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
