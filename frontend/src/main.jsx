// bring in React and React Router
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// bring in our context providers
import AuthProvider from "./context/AuthProvider";
import MusicProvider from "./context/MusicContext";

// bring in our application and music player
import App from "./App";
import MusicPlayer from "./components/MusicPlayer";

// bring in our global styles
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <MusicProvider>
                    <App />
                    <MusicPlayer />
                </MusicProvider>
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);
