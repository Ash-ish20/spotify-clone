import Song from "../models/song.model.js";
import Album from "../models/album.model.js";
import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import { uploadToCloudinary } from "../lib/cloudinary.js";

export const createSong = async (req, res) => {
  try {
    const { title, artist, albumId } = req.body;
    const duration = Number(req.body.duration);

    if (!title || !artist || isNaN(duration)) {
      return res.status(400).json({ message: "title, artist, and duration (number) are required" });
    }

    let imageUrl, audioUrl;

    if (req.files?.imageFile) {
      const buf = req.files.imageFile[0].buffer;
      const mime = req.files.imageFile[0].mimetype || "image/jpeg";
      imageUrl = await uploadToCloudinary(`data:${mime};base64,${buf.toString("base64")}`);
    } else {
      imageUrl = req.body.imageUrl;
    }

    if (req.files?.audioFile) {
      const buf = req.files.audioFile[0].buffer;
      const mime = req.files.audioFile[0].mimetype || "audio/mpeg";
      audioUrl = await uploadToCloudinary(`data:${mime};base64,${buf.toString("base64")}`, "video");
    } else {
      audioUrl = req.body.audioUrl;
    }

    if (!imageUrl || !audioUrl) {
      return res.status(400).json({ message: "image and audio are required (file or URL)" });
    }

    const song = await Song.create({ title, artist, imageUrl, audioUrl, duration, albumId: albumId || null });
    if (albumId) await Album.findByIdAndUpdate(albumId, { $push: { songs: song._id } });
    res.status(201).json(song);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSong = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: "Song not found" });
    if (song.albumId) await Album.findByIdAndUpdate(song.albumId, { $pull: { songs: song._id } });
    await song.deleteOne();
    res.json({ message: "Song deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createAlbum = async (req, res) => {
  try {
    const { title, artist } = req.body;
    const releaseYear = Number(req.body.releaseYear);

    if (!title || !artist || isNaN(releaseYear)) {
      return res.status(400).json({ message: "title, artist, and releaseYear (number) are required" });
    }

    let imageUrl;
    if (req.files?.imageFile) {
      const buf = req.files.imageFile[0].buffer;
      const mime = req.files.imageFile[0].mimetype || "image/jpeg";
      imageUrl = await uploadToCloudinary(`data:${mime};base64,${buf.toString("base64")}`);
    } else {
      imageUrl = req.body.imageUrl;
    }

    if (!imageUrl) {
      return res.status(400).json({ message: "image is required (file or URL)" });
    }

    const album = await Album.create({ title, artist, imageUrl, releaseYear });
    res.status(201).json(album);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteAlbum = async (req, res) => {
  try {
    await Song.deleteMany({ albumId: req.params.id });
    await Album.findByIdAndDelete(req.params.id);
    res.json({ message: "Album deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStats = async (req, res) => {
  try {
    const [totalSongs, totalAlbums, totalUsers, totalMessages] = await Promise.all([
      Song.countDocuments(), Album.countDocuments(), User.countDocuments(), Message.countDocuments(),
    ]);
    res.json({ totalSongs, totalAlbums, totalUsers, totalMessages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
