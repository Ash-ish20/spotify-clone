import express from "express";
import multer from "multer";
import { createSong, deleteSong, createAlbum, deleteAlbum, getStats } from "../controllers/admin.controller.js";
import { protectRoute, requireAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(protectRoute, requireAdmin);
router.get("/stats", getStats);
router.post("/songs", upload.fields([{ name: "imageFile" }, { name: "audioFile" }]), createSong);
router.delete("/songs/:id", deleteSong);
router.post("/albums", upload.fields([{ name: "imageFile" }]), createAlbum);
router.delete("/albums/:id", deleteAlbum);
export default router;
