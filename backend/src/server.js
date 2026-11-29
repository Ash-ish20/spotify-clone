import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import { connectDB } from "./config/db.js";
import { app, server } from "./lib/socket.js";
import songRoutes from "./routes/song.route.js";
import albumRoutes from "./routes/album.route.js";
import adminRoutes from "./routes/admin.route.js";
import userRoutes from "./routes/user.route.js";

dotenv.config();
const PORT = process.env.PORT || 5001;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(clerkMiddleware());

app.use("/api/songs", songRoutes);
app.use("/api/albums", albumRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);

connectDB().then(() => server.listen(PORT, () => console.log(`Server running on port ${PORT}`)));
