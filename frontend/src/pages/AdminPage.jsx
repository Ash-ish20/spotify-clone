import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";

function AdminPage() {
  const [stats, setStats] = useState(null);
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [songForm, setSongForm] = useState({ title: "", artist: "", duration: "", albumId: "" });
  const [songImageFile, setSongImageFile] = useState(null);
  const [songAudioFile, setSongAudioFile] = useState(null);
  const [albumForm, setAlbumForm] = useState({ title: "", artist: "", releaseYear: "" });
  const [albumImageFile, setAlbumImageFile] = useState(null);
  const [uploadingSong, setUploadingSong] = useState(false);
  const [uploadingAlbum, setUploadingAlbum] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = () => {
    axiosInstance.get("/admin/stats").then((r) => setStats(r.data));
    axiosInstance.get("/songs").then((r) => setSongs(r.data));
    axiosInstance.get("/albums").then((r) => setAlbums(r.data));
  };

  useEffect(() => { fetchData(); }, []);

  const createSong = async (e) => {
    e.preventDefault();
    setError(null);
    setUploadingSong(true);
    try {
      const fd = new FormData();
      fd.append("title", songForm.title);
      fd.append("artist", songForm.artist);
      fd.append("duration", songForm.duration);
      if (songForm.albumId) fd.append("albumId", songForm.albumId);
      if (songImageFile) fd.append("imageFile", songImageFile);
      if (songAudioFile) fd.append("audioFile", songAudioFile);
      await axiosInstance.post("/admin/songs", fd);
      setSongForm({ title: "", artist: "", duration: "", albumId: "" });
      setSongImageFile(null);
      setSongAudioFile(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setUploadingSong(false);
    }
  };

  const deleteSong = async (id) => {
    await axiosInstance.delete(`/admin/songs/${id}`);
    setSongs(songs.filter((s) => s._id !== id));
  };

  const createAlbum = async (e) => {
    e.preventDefault();
    setError(null);
    setUploadingAlbum(true);
    try {
      const fd = new FormData();
      fd.append("title", albumForm.title);
      fd.append("artist", albumForm.artist);
      fd.append("releaseYear", albumForm.releaseYear);
      if (albumImageFile) fd.append("imageFile", albumImageFile);
      await axiosInstance.post("/admin/albums", fd);
      setAlbumForm({ title: "", artist: "", releaseYear: "" });
      setAlbumImageFile(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setUploadingAlbum(false);
    }
  };

  const deleteAlbum = async (id) => {
    await axiosInstance.delete(`/admin/albums/${id}`);
    setAlbums(albums.filter((a) => a._id !== id));
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white p-6 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 rounded px-4 py-2 mb-4 text-sm">
          {error}
        </div>
      )}

      {stats && (
        <div className="grid grid-cols-4 gap-4 mb-8">
          {Object.entries(stats).map(([key, val]) => (
            <div key={key} className="bg-zinc-800 rounded-lg p-4">
              <p className="text-zinc-400 text-sm">{key}</p>
              <p className="text-2xl font-bold">{val}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-8">
        {/* Add Song */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Add Song</h2>
          <form onSubmit={createSong} className="flex flex-col gap-3">
            {["title", "artist"].map((f) => (
              <input key={f} className="bg-zinc-700 rounded px-3 py-2 text-sm" placeholder={f}
                value={songForm[f]} onChange={(e) => setSongForm({ ...songForm, [f]: e.target.value })} />
            ))}
            <input type="number" className="bg-zinc-700 rounded px-3 py-2 text-sm" placeholder="duration (seconds)"
              value={songForm.duration} onChange={(e) => setSongForm({ ...songForm, duration: e.target.value })} />
            <label className="text-sm text-zinc-400">Image File</label>
            <input type="file" accept="image/*" className="text-sm"
              onChange={(e) => setSongImageFile(e.target.files[0])} />
            <label className="text-sm text-zinc-400">Audio File</label>
            <input type="file" accept="audio/*" className="text-sm"
              onChange={(e) => setSongAudioFile(e.target.files[0])} />
            <select className="bg-zinc-700 rounded px-3 py-2 text-sm"
              value={songForm.albumId} onChange={(e) => setSongForm({ ...songForm, albumId: e.target.value })}>
              <option value="">No Album</option>
              {albums.map((a) => <option key={a._id} value={a._id}>{a.title}</option>)}
            </select>
            <button
              className="bg-green-500 text-black rounded py-2 font-bold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              type="submit"
              disabled={uploadingSong}
            >
              {uploadingSong ? (
                <>
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Uploading...
                </>
              ) : "Add Song"}
            </button>
          </form>
          <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
            {songs.map((s) => (
              <div key={s._id} className="flex justify-between items-center bg-zinc-700 rounded px-3 py-2 text-sm">
                <span>{s.title}</span>
                <button onClick={() => deleteSong(s._id)} className="text-red-400 hover:text-red-300">Delete</button>
              </div>
            ))}
          </div>
        </div>

        {/* Add Album */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Add Album</h2>
          <form onSubmit={createAlbum} className="flex flex-col gap-3">
            {["title", "artist", "releaseYear"].map((f) => (
              <input key={f} className="bg-zinc-700 rounded px-3 py-2 text-sm" placeholder={f}
                value={albumForm[f]} onChange={(e) => setAlbumForm({ ...albumForm, [f]: e.target.value })} />
            ))}
            <label className="text-sm text-zinc-400">Image File</label>
            <input type="file" accept="image/*" className="text-sm"
              onChange={(e) => setAlbumImageFile(e.target.files[0])} />
            <button
              className="bg-green-500 text-black rounded py-2 font-bold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              type="submit"
              disabled={uploadingAlbum}
            >
              {uploadingAlbum ? (
                <>
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Uploading...
                </>
              ) : "Add Album"}
            </button>
          </form>
          <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
            {albums.map((a) => (
              <div key={a._id} className="flex justify-between items-center bg-zinc-700 rounded px-3 py-2 text-sm">
                <span>{a.title}</span>
                <button onClick={() => deleteAlbum(a._id)} className="text-red-400 hover:text-red-300">Delete</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPage;
