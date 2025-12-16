const mongoose = require("mongoose")
const UserAccountSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
        minlength: [6, "Username must be at least 6 characters"],
        maxlength: [20, "Username must be at most 20 characters"],
        trim: true
    },
    password: {
        type: String,
        required: true // hashed password only
    }
}, { timestamps: true });

module.exports = mongoose.model("UserAccount", UserAccountSchema);