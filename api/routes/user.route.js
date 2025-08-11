import express from "express";
import {
  test,
  updatesUser,
  deleteUser,
  signOutUser,
  getUsers,
  getUser,
} from "../controllers/user.controller.js";
import { verifyToken } from "../utils/verifyUser.js";
const router = express.Router();

router.get("/test", test);
router.put("/update/:userId", verifyToken, updatesUser);
router.delete("/deleteUser/:userId", verifyToken, deleteUser);
router.post("/signOut", signOutUser);
router.get("/getusers", verifyToken, getUsers);
router.get("/:userId", getUser);

export default router;
