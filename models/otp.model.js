import mongoose from "mongoose";
const otpSchema = new mongoose.Schema({

    sendby: { type: String, required: true, },
    sendfrom: { type: String, enum: ["email", "mobile"] ,required: true},
    sendfor: { type: String, enum: ["verification", "forgot", "other"], required: true},
    otp: { type: String, required: true},
    expiryAT: { type: Date ,required: true }
}, { timestamps: true });
export const Otp = mongoose.model("Otp", otpSchema)