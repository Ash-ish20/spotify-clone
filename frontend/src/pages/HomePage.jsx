import { useEffect } from "react";
import { useMusicStore } from "../stores/useMusicStore";
import { usePlayerStore } from "../stores/usePlayerStore";

function SongCard({ song, songs, index }) {
  const { playAlbum, currentSong, isPlaying, togglePlay } = usePlayerStore();

  const isActive = currentSong?._id === song._id;

  const handleClick = () => {
    if (isActive) {
      togglePlay();
    } else {
      playAlbum(songs, index);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="bg-zinc-800 rounded-lg p-4 cursor-pointer hover:bg-zinc-700 transition-colors group"
    >
      <div className="relative mb-4">
        <img src={song.imageUrl} alt={song.title} className="w-full aspect-square object-cover rounded-md" />
        <button className="absolute bottom-2 right-2 bg-green-500 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity">
          {isActive && isPlaying ? "⏸" : "▶"}
        </button>
      </div>
      <p className={`font-semibold truncate ${isActive ? "text-green-400" : "text-white"}`}>{song.title}</p>
      <p className="text-zinc-400 text-sm truncate">{song.artist}</p>
    </div>
  );
}

function Section({ title, songs }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {songs.map((song, i) => (
          <SongCard key={song._id} song={song} songs={songs} index={i} />
        ))}
      </div>
    </div>
  );
}

function HomePage() {
  const { featuredSongs, madeForYouSongs, trendingSongs, fetchFeaturedSongs, fetchMadeForYouSongs, fetchTrendingSongs } = useMusicStore();

  useEffect(() => {
    fetchFeaturedSongs();
    fetchMadeForYouSongs();
    fetchTrendingSongs();
  }, []);

  return (
    <div className="p-6 overflow-y-auto h-full">
      <Section title="Featured Songs" songs={featuredSongs} />
      <Section title="Made For You" songs={madeForYouSongs} />
      <Section title="Trending" songs={trendingSongs} />
    </div>
  );
}

export default HomePage;
