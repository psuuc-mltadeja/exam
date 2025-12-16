const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    name: {
        type:String,
        required: [true, "Name should not be empty"],
        minlength: [3, "Name should atleast 3 letters long"],
        maxlength: [100, "max 100"]
    },
    age:{
        type:Number,
        required: [true, "Age is required"],
        min: [1, "Name should atleast 1 letters long"],
        max: [100, "max 100"]
        
    },
    course:{
        type: String,
        required:[true, "course should not be empty"],
        enum: [
            "BSIT",
            "BSCE",
            "BSCS"
        ],

    },
    createdAt:{
        type: Date,
        default:Date.now
    }
},
{
    timestamps:true
})

module.exports = mongoose.model("UserSchema", UserSchema)