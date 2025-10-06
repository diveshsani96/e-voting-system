import express from "express";
import { registerUser, loginUser, getCandidates, castVote } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/candidates", authenticateToken, getCandidates);
router.post("/vote", authenticateToken, authorizeRoles("voter"), castVote);

export default router;
