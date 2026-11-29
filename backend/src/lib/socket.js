import { Server } from "socket.io";
import http from "http";
import express from "express";
import Message from "../models/message.model.js";

export const app = express();
export const server = http.createServer(app);
export const io = new Server(server, {
  cors: { origin: "http://localhost:5173" },
});

const userSockets = new Map();    // userId → socketId
const userActivities = new Map(); // userId → activity string

io.on("connection", (socket) => {
  socket.on("user_connected", (userId) => {
    userSockets.set(userId, socket.id);
    io.emit("user_connected", userId);
    socket.emit("users_online", Array.from(userSockets.keys()));
    io.emit("activities", Array.from(userActivities.entries()));
  });

  socket.on("update_activity", ({ userId, activity }) => {
    userActivities.set(userId, activity);
    io.emit("activity_updated", { userId, activity });
  });

  socket.on("send_message", async ({ senderId, receiverId, content }) => {
    try {
      const message = await Message.create({ senderId, receiverId, content });
      const receiverSocketId = userSockets.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receive_message", message);
      }
      socket.emit("message_sent", message);
    } catch (error) {
      socket.emit("message_error", error.message);
    }
  });

  socket.on("disconnect", () => {
    for (const [userId, socketId] of userSockets.entries()) {
      if (socketId === socket.id) {
        userSockets.delete(userId);
        userActivities.delete(userId);
        io.emit("user_disconnected", userId);
        break;
      }
    }
  });
});
