import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuth, SignIn } from "@clerk/react";
import Sidebar from "./components/Sidebar";
import AudioPlayer from "./components/AudioPlayer";
import HomePage from "./pages/HomePage";
import AlbumPage from "./pages/AlbumPage";
import AdminPage from "./pages/AdminPage";
import { axiosInstance } from "./lib/axios";
import { useChatStore } from "./stores/useChatStore";

function App() {
  const { isLoaded, isSignedIn, getToken, userId } = useAuth();
  const { initSocket, disconnectSocket } = useChatStore();

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    const interceptorId = axiosInstance.interceptors.request.use(async (config) => {
      const token = await getToken();
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    initSocket(userId);

    return () => {
      axiosInstance.interceptors.request.eject(interceptorId);
      disconnectSocket();
    };
  }, [isLoaded, isSignedIn, userId, getToken, initSocket, disconnectSocket]);

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return (
      <div className="h-screen bg-zinc-950 flex items-center justify-center">
        <SignIn />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="h-screen bg-zinc-950 text-white flex flex-col">
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-hidden bg-zinc-800">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/albums/:id" element={<AlbumPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>
        </div>
        <AudioPlayer />
      </div>
    </BrowserRouter>
  );
}

export default App;
