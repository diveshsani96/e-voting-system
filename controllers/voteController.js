import Vote from "../models/Vote.js";

export const castVote = async (req, res) => {
  const { candidateId } = req.body;
  try {
    // Check if user has already voted
    const alreadyVoted = await Vote.findOne({ user: req.user._id });
    if (alreadyVoted) return res.status(400).json({ message: "You have already voted" });

    const vote = await Vote.create({ user: req.user._id, candidate: candidateId });
    res.json({ message: "Vote cast successfully", vote });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
