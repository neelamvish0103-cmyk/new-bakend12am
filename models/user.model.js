
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
          
    password: {
        type: String,
        required: true
    },
    isEmailverified: { type: Boolean, default: false },

    isAtive:{type: Boolean, default: true },
    // 🔽 Profile Fields
    phone: {
        type: String
    },

    address: {
        city: String,
        state: String,
        pincode: String
    },

    city: {
        type: String
    },

    state: {
        type: String
    },

    pincode: {
        type: String
    },

    dob: {
        type: Date
    },

    gender: {
        type: String,
        enum: ["male", "female", "other"]
    },

    bio: {
        type: String,
        maxlength: 300
    },

    profileUrl: {
        type: String
    },

    // 🔽 Arrays (important for skills/interests)
    skills: [{
        type: String
    }],

    interests: [{
        type: String
    }],

    hobbies: [{
        type: String
    }]

}, {
    timestamps: true
});

export const user = mongoose.model("User", userSchema);