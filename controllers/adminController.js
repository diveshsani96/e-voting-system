import User from "../models/User.js";
import Vote from "../models/Vote.js";

export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  await User.findByIdAndDelete(id);
  res.json({ message: "User deleted successfully" });
};

export const getAllVotes = async (req, res) => {
  const votes = await Vote.find();
  res.json(votes);
};
