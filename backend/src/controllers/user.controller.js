import { getAuth } from "@clerk/express";
import User from "../models/user.model.js";
import Message from "../models/message.model.js";

export const getAllUsers = async (req, res) => {
  try {
    const { userId } = getAuth(req);
    const users = await User.find({ clerkId: { $ne: userId } });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { userId: myId } = getAuth(req);
    const { userId } = req.params;
    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userId },
        { senderId: userId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
