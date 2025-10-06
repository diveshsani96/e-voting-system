import Vote from "../models/Vote.js";

export const preventDuplicateVote = async (req, res, next) => {
  const { electionId } = req.body;

  const alreadyVoted = await Vote.findOne({
    election: electionId,
    voter: req.user._id,
  });

  if (alreadyVoted) {
    return res.status(400).json({ message: "You have already voted in this election" });
  }

  next();
};
