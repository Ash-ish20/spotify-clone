import { useEffect, useRef, useState } from "react";
import { usePlayerStore } from "../stores/usePlayerStore";

const formatTime = (s) => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;

function AudioPlayer() {
  const { currentSong, isPlaying, togglePlay, playNext, playPrev } = usePlayerStore();
  const audioRef = useRef(new Audio());
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    if (currentSong) {
      audioRef.current.src = currentSong.audioUrl;
      audioRef.current.load();
      if (isPlaying) audioRef.current.play();
    }
  }, [currentSong]);

  useEffect(() => {
    if (isPlaying) audioRef.current.play();
    else audioRef.current.pause();
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = volume;
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", playNext);
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", playNext);
    };
  }, [playNext]);

  if (!currentSong) return (
    <div className="h-20 bg-zinc-900 border-t border-zinc-800 flex items-center justify-center text-zinc-500 text-sm">
      No song selected
    </div>
  );

  return (
    <div className="h-20 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between px-4 gap-4">
      {/* Song info */}
      <div className="flex items-center gap-3 w-64">
        <img src={currentSong.imageUrl} alt={currentSong.title} className="w-12 h-12 rounded object-cover" />
        <div className="truncate">
          <p className="text-white text-sm font-medium truncate">{currentSong.title}</p>
          <p className="text-zinc-400 text-xs truncate">{currentSong.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center flex-1 max-w-xl gap-1">
        <div className="flex items-center gap-6">
          <button onClick={playPrev} className="text-zinc-400 hover:text-white text-lg">⏮</button>
          <button onClick={togglePlay} className="bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg hover:scale-105 transition">
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={playNext} className="text-zinc-400 hover:text-white text-lg">⏭</button>
        </div>
        <div className="flex items-center gap-2 w-full text-xs text-zinc-400">
          <span>{formatTime(currentTime)}</span>
          <input type="range" min={0} max={duration || 1} value={currentTime}
            onChange={(e) => { audioRef.current.currentTime = e.target.value; setCurrentTime(e.target.value); }}
            className="flex-1 accent-green-500" />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="flex items-center gap-2 w-36 shrink-0">
        <span className="text-zinc-400 text-sm shrink-0">
          {volume == 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
        </span>
        <input type="range" min={0} max={1} step={0.01} value={volume}
          onChange={(e) => { const v = Number(e.target.value); setVolume(v); audioRef.current.volume = v; }}
          className="w-24 accent-green-500 cursor-pointer" />
      </div>
    </div>
  );
}

export default AudioPlayer;
