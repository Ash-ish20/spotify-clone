import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useClerk, useUser } from "@clerk/react";
import { useMusicStore } from "../stores/useMusicStore";

function Sidebar() {
  const { albums, fetchAlbums } = useMusicStore();
  const { signOut } = useClerk();
  const { user } = useUser();

  useEffect(() => { fetchAlbums(); }, []);

  return (
    <div className="w-56 bg-zinc-900 flex flex-col h-full">
      <div className="p-4 border-b border-zinc-800">
        <h1 className="text-green-500 font-bold text-xl">🎵 Spotify</h1>
      </div>
      <nav className="p-4 flex flex-col gap-2">
        <Link to="/" className="text-zinc-300 hover:text-white text-sm py-1">🏠 Home</Link>
        <Link to="/admin" className="text-zinc-300 hover:text-white text-sm py-1">⚙️ Admin</Link>
      </nav>
      <div className="p-4 flex-1 overflow-y-auto">
        <p className="text-zinc-500 text-xs uppercase font-bold mb-3">Albums</p>
        {albums.map((album) => (
          <Link key={album._id} to={`/albums/${album._id}`}
            className="flex items-center gap-3 mb-3 hover:bg-zinc-800 rounded p-1 transition-colors">
            <img src={album.imageUrl} alt={album.title} className="w-10 h-10 rounded object-cover" />
            <div className="truncate">
              <p className="text-white text-sm truncate">{album.title}</p>
              <p className="text-zinc-400 text-xs truncate">{album.artist}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="p-4 border-t border-zinc-800">
        {user && (
          <div className="flex items-center gap-2 mb-2">
            <img src={user.imageUrl} alt={user.fullName} className="w-7 h-7 rounded-full" />
            <span className="text-zinc-300 text-xs truncate">{user.fullName}</span>
          </div>
        )}
        <button onClick={() => signOut()} className="w-full text-left text-zinc-400 hover:text-white text-xs py-1">
          Sign out
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
