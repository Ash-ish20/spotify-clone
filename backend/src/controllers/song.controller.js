import Song from "../models/song.model.js";

export const getAllSongs = async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFeaturedSongs = async (req, res) => {
  try {
    const songs = await Song.aggregate([{ $sample: { size: 6 } }]);
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMadeForYouSongs = async (req, res) => {
  try {
    const songs = await Song.aggregate([{ $sample: { size: 4 } }]);
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTrendingSongs = async (req, res) => {
  try {
    const songs = await Song.aggregate([{ $sample: { size: 4 } }]);
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
