const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const authorizeRoles = require("../middleware/roles");
const { createElection, getElections } = require("../controllers/electionController");


router.post("/", authenticateToken, authorizeRoles("admin"), createElection);

router.get("/", authenticateToken, getElections);


module.exports = router;