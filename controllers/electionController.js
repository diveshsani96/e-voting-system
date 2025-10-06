const Election = require("../models/Election");


// Create election (Admin only)
exports.createElection = async (req, res) => {
try {
const { title, description, candidates } = req.body;


const newElection = new Election({
title,
description,
candidates,
createdBy: req.user.id,
});


await newElection.save();
res.status(201).json({ message: "Election created successfully", election: newElection });
} catch (err) {
res.status(500).json({ message: "Error creating election", error: err.message });
}
};


// Get all elections
exports.getElections = async (req, res) => {
try {
const elections = await Election.find().populate("createdBy", "name email");
res.json(elections);
} catch (err) {
res.status(500).json({ message: "Error fetching elections", error: err.message });
}
};