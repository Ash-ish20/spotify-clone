import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import { io } from "socket.io-client";

export const useChatStore = create((set, get) => ({
  users: [],
  messages: [],
  selectedUser: null,
  socket: null,
  onlineUsers: [],
  userActivities: new Map(),

  initSocket: (userId) => {
    const socket = io("http://localhost:5001");
    socket.on("connect", () => {
      socket.emit("user_connected", userId);
    });
    socket.on("users_online", (users) => set({ onlineUsers: users }));
    socket.on("user_connected", (userId) =>
      set((s) => ({ onlineUsers: [...new Set([...s.onlineUsers, userId])] }))
    );
    socket.on("user_disconnected", (userId) =>
      set((s) => ({ onlineUsers: s.onlineUsers.filter((id) => id !== userId) }))
    );
    socket.on("activities", (activities) =>
      set({ userActivities: new Map(activities) })
    );
    socket.on("activity_updated", ({ userId, activity }) =>
      set((s) => {
        const map = new Map(s.userActivities);
        map.set(userId, activity);
        return { userActivities: map };
      })
    );
    socket.on("receive_message", (message) =>
      set((s) => ({ messages: [...s.messages, message] }))
    );
    socket.on("message_sent", (message) =>
      set((s) => ({ messages: [...s.messages, message] }))
    );
    set({ socket });
  },

  disconnectSocket: () => {
    get().socket?.disconnect();
    set({ socket: null });
  },

  fetchUsers: async () => {
    const { data } = await axiosInstance.get("/users");
    set({ users: data });
  },

  fetchMessages: async (userId) => {
    const { data } = await axiosInstance.get(`/users/messages/${userId}`);
    set({ messages: data });
  },

  sendMessage: (senderId, receiverId, content) => {
    get().socket?.emit("send_message", { senderId, receiverId, content });
  },

  setSelectedUser: (user) => set({ selectedUser: user, messages: [] }),

  updateActivity: (userId, activity) => {
    get().socket?.emit("update_activity", { userId, activity });
  },
}));
