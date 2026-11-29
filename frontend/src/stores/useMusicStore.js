import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

export const useMusicStore = create((set, get) => ({
  songs: [],
  albums: [],
  currentAlbum: null,
  featuredSongs: [],
  madeForYouSongs: [],
  trendingSongs: [],
  isLoading: false,

  fetchSongs: async () => {
    set({ isLoading: true });
    try {
      const { data } = await axiosInstance.get("/songs");
      set({ songs: data });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchFeaturedSongs: async () => {
    const { data } = await axiosInstance.get("/songs/featured");
    set({ featuredSongs: data });
  },

  fetchMadeForYouSongs: async () => {
    const { data } = await axiosInstance.get("/songs/made-for-you");
    set({ madeForYouSongs: data });
  },

  fetchTrendingSongs: async () => {
    const { data } = await axiosInstance.get("/songs/trending");
    set({ trendingSongs: data });
  },

  fetchAlbums: async () => {
    const { data } = await axiosInstance.get("/albums");
    set({ albums: data });
  },

  fetchAlbumById: async (id) => {
    const { data } = await axiosInstance.get(`/albums/${id}`);
    set({ currentAlbum: data });
  },
}));
