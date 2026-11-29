import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useMusicStore } from "../stores/useMusicStore";
import { usePlayerStore } from "../stores/usePlayerStore";

const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

function AlbumPage() {
  const { id } = useParams();
  const { currentAlbum, fetchAlbumById } = useMusicStore();
  const { playAlbum, currentSong, isPlaying, togglePlay, setCurrentSong } = usePlayerStore();

  useEffect(() => { fetchAlbumById(id); }, [id]);

  if (!currentAlbum) return <div className="text-white p-6">Loading...</div>;

  return (
    <div className="p-6 overflow-y-auto h-full">
      <div className="flex gap-6 mb-8">
        <img src={currentAlbum.imageUrl} alt={currentAlbum.title} className="w-48 h-48 rounded-lg object-cover shadow-xl" />
        <div className="flex flex-col justify-end">
          <p className="text-zinc-400 text-sm">Album</p>
          <h1 className="text-4xl font-bold text-white mt-2 mb-4">{currentAlbum.title}</h1>
          <p className="text-zinc-400">{currentAlbum.artist} • {currentAlbum.releaseYear} • {currentAlbum.songs.length} songs</p>
          <button
            onClick={() => playAlbum(currentAlbum.songs, 0)}
            className="mt-4 bg-green-500 text-black px-8 py-3 rounded-full font-bold w-fit hover:bg-green-400"
          >
            Play
          </button>
        </div>
      </div>

      <table className="w-full text-zinc-400 text-sm">
        <thead>
          <tr className="border-b border-zinc-700 text-left">
            <th className="pb-2 w-8">#</th>
            <th className="pb-2">Title</th>
            <th className="pb-2 text-right">Duration</th>
          </tr>
        </thead>
        <tbody>
          {currentAlbum.songs.map((song, i) => (
            <tr
              key={song._id}
              onClick={() => {
                if (currentSong?._id === song._id) togglePlay();
                else playAlbum(currentAlbum.songs, i);
              }}
              className={`hover:bg-zinc-800 cursor-pointer rounded ${currentSong?._id === song._id ? "text-green-400" : ""}`}
            >
              <td className="py-2">{i + 1}</td>
              <td className="py-2">
                <p className="font-medium text-white">{song.title}</p>
                <p className="text-xs">{song.artist}</p>
              </td>
              <td className="py-2 text-right">{formatDuration(song.duration)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AlbumPage;
