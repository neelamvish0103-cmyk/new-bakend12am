import express from "express";
import {
    signup,
    login,
    getAllUser,
    completeProfile,
    updateUser,
    deleteUser,
    userStatus,
    getUserProfile
} from "../controllers/user.controllers.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/alluser", getAllUser);
router.put("/completeprofile/:id", completeProfile);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);
router.patch("/status/:id", userStatus);
router.get("/profile/:id", getUserProfile);
export default router;