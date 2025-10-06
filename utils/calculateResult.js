import Vote from "../models/Vote.js";
import Candidate from "../models/Candidate.js";

export const calculateResults = async (electionId) => {
  const votes = await Vote.find({ election: electionId });
  const candidates = await Candidate.find({ election: electionId });

  const results = candidates.map((c) => ({
    candidate: c.name,
    votes: votes.filter((v) => v.candidate.toString() === c._id.toString()).length,
  }));

  // Sort by votes (descending)
  results.sort((a, b) => b.votes - a.votes);
  return results;
};
