import express from "express";
import { getAllUsers, deleteUser, getAllVotes } from "../controllers/adminController.js";
import { authenticateToken } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.use(authenticateToken, authorizeRoles("admin"));

router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.get("/votes", getAllVotes);

export default router;
