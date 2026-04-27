import { Otp } from "../models/otp.model.js";
import { generateOtp } from "../utils/generateOtp.js";
import { user } from "../models/user.model.js";


export const sendOtp = async (req, res) => {
    try {
        const { sendby, sendfrom, sendfor } = req.body;

        if (!sendby || !sendfrom) {
            return res.status(400).json({
                message: "Required fields missing"
            });
        }

        const otpCode = generateOtp();
        console.log("Generated OTP 👉", otpCode);

        const expiryTime = new Date(Date.now() + 10 * 60 * 1000);

        const newOtp = await Otp.create({
            sendby,
            sendfrom,
            sendfor,
            otp: otpCode,
            expiryAT: expiryTime
        });

        return res.status(200).json({
            message: "OTP sent successfully",
            otp: otpCode,
            data: newOtp
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


export const verifyOtp = async (req, res) => {
    try {
        const { sendby, sendfrom, sendfor, otp } = req.body;

        if (!sendby || !sendfrom || !sendfor || !otp) {
            return res.status(400).json({
                message: "sendby, sendfrom, sendfor and otp are required"
            });
        }

        const otprecord = await Otp.findOne({ sendby, sendfrom, sendfor });
        console.log()

        if (!otprecord) {
            return res.json({
                status: false,
                message: "OTP not found"
            });
        }

        // if (otprecord.expiryAT < Date.now()) {
        //     return res.json({
        //         status: false,
        //         message: "OTP expired"
        //     });
        // }

        if (otprecord.otp != otp) {
            return res.json({
                status: false,
                message: "Wrong OTP"
            });
        }

        const user = await user.findOne({ email: sendby });

        if (!user) {
            return res.json({
                status: false,
                message: "User not found"
            });
        }

        if (user.isEmailVerified === true) {
            return res.json({
                status: false,
                message: "Email already verified"
            });
        }

        user.isEmailVerified = true;
        await user.save();

        return res.status(200).json({
            message: "OTP verified successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};