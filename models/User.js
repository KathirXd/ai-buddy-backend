// backend/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String }, // optional for OAuth providers
  provider: { type: String, default: "local" }, // local | google | facebook
  createdAt: { type: Date, default: Date.now },
});

// Export model (CommonJS)
module.exports = mongoose.models?.User || mongoose.model("User", userSchema);
