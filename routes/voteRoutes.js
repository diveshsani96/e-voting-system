const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const authorizeRoles = require("../middleware/roles");
const voteGuard = require("../middleware/voteGuard");
const { castVote, getResults } = require("../controllers/voteController");


router.post("/", authenticateToken, authorizeRoles("voter"), voteGuard, castVote);


router.get("/results/:electionId", authenticateToken, getResults);


module.exports = router;