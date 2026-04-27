import  {user}  from "../models/user.model.js";

import { sendError, sendResponse } from "../utils/responce.js";

export const signup = async (req, res) => {
    try {
        const { name, email, mobile, password, role } = req.body;
console.log("Params 👉", req.params);
console.log("ID 👉", req.params.id);
        if (!name || !email || !password || !mobile || !role) {
            return sendError(res, "All fields are required", 400);
        }

        const existuser = await user.findOne({ email: email.toLowerCase() });

        if (existuser) {
            return sendError(res, "Email already exists", 409);
        }

        const newUser = await user.create({
            name,
            email: email.toLowerCase().trim(),
            phone: mobile, // ✅ FIX
            password,
            role: role || "user"
        });

        console.log("User saved 👉", newUser);

        return sendResponse(res, "User created successfully", newUser, 201);

    } catch (error) {
        console.log("Signup Error 👉", error);
        return sendError(res, "Server error", 500, error.message);
    }
};
export const completeProfile = async (req, res) => {
    try {
        const userId = req.params.id;
//  const {
//             name,
//             age,
//             email,
//             phone,
//             dob,
//             gender,
//             bio,
//             skills,
//             address
//         } = req.body;
        // check user exist
        const existingUser = await user.findById(userId);
        if (!existingUser) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        // update full profile
        const updatedUser = await user.findByIdAndUpdate(
            userId,
            {
                name: req.body.name,
                age: req.body.age,
                email: req.body.email,
                phone: req.body.phone,
                dob: req.body.dob,
                gender: req.body.gender,
                bio: req.body.bio,
                skills: req.body.skills,
                address: {
                    city: req.body.address?.city,
                    state: req.body.address?.state,
                    pincode: req.body.address?.pincode
                }
            },
            { new: true }
        );

        return res.status(200).json({
            message: "Profile fully updated",
            data: updatedUser,
            success: true
        });

    } catch (error) {
        console.log("ERROR 👉", error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return sendError(res, "All fields are required", 400);
        }

        const existuser = await user.findOne({email});

        if (!existuser) {
            return sendError(res, "email not registered", 404);
        }

        if (existuser.password != password) {
            return sendError(res, "Invalid password", 401);
        }

        return sendResponse(res, "Login successful", existuser, 200);

    } catch (error) {
        return sendError(res, "Server error", 500, error.message);
    }
};

export const getAllUser = async (req, res) => {
    try {
        const alluser = await user.find().select("-password");

        return sendResponse(res, "Users fetched successfully", alluser, 200);

    } catch (error) {
        return sendError(res, "Server error", 500, error.message);
    }
};


export const updateUser = async (req, res) => {
    try {
        const  id  = req.params.id;

        if (!id) {
            return res.status(400).json({
                status: false,
                message: "User ID is required"
            });
        }

        // ❌ fields NOT allowed to update
        const restrictedFields = ["email", "phone"];

        // remove restricted fields from body
        restrictedFields.forEach(field => {
            if (req.body[field]) {
                delete req.body[field];
            }
        });

        // update user
        const updateUser = await user.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        ).select("-password");

        if (!updateUser) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "Profile updated successfully",
            data: updateUser
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Server error",
            error: error.message
        });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({
                status: false,
                message: "User ID is required"
            });
        }

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "User deleted successfully",
            data: deletedUser
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Server error",
            error: error.message
        });
    }
};

export const userStatus = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({
                status: false,
                message: "User ID is required"
            });
        }

        const foundUser = await User.findById(id);

        if (!foundUser) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        foundUser.isActive = !foundUser.isActive;
        await foundUser.save();

        return res.status(200).json({
            status: true,
            message: `User is now ${foundUser.isActive ? "Active" : "Inactive"}`,
            data: foundUser
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Server error",
            error: error.message
        });
    }
};

export const getUserProfile = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({
                status: false,
                message: "User ID is required"
            });
        }

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "Profile fetched successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Server error",
            error: error.message
        });
    }
};