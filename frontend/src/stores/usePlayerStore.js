import { create } from "zustand";

export const usePlayerStore = create((set, get) => ({
  currentSong: null,
  isPlaying: false,
  queue: [],
  currentIndex: -1,

  initializeQueue: (songs) => {
    set({ queue: songs, currentSong: songs[0] || null, currentIndex: 0 });
  },

  playAlbum: (songs, startIndex = 0) => {
    if (!songs.length) return;
    set({ queue: songs, currentSong: songs[startIndex], currentIndex: startIndex, isPlaying: true });
  },

  setCurrentSong: (song) => {
    if (!song) return;
    const { queue } = get();
    const index = queue.findIndex((s) => s._id === song._id);
    set({ currentSong: song, currentIndex: index === -1 ? 0 : index, isPlaying: true });
  },

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

  playNext: () => {
    const { currentIndex, queue } = get();
    const nextIndex = currentIndex + 1;
    if (nextIndex < queue.length) {
      set({ currentSong: queue[nextIndex], currentIndex: nextIndex, isPlaying: true });
    } else {
      set({ isPlaying: false });
    }
  },

  playPrev: () => {
    const { currentIndex, queue } = get();
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      set({ currentSong: queue[prevIndex], currentIndex: prevIndex, isPlaying: true });
    }
  },
}));
