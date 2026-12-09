// bring in our React hooks and router
import {
    useCallback,
    useEffect,
    useRef,
    useState
} from "react";
import { useLocation } from "react-router-dom";
import { MusicContext } from "../hooks/useMusic";

// define our fashion soundtracks
const tracks = [
    {
        id: "home",
        title: "The Grand Entrance",
        src: "/audio/grand-entrance.m4a"
    },
    {
        id: "archives",
        title: "Fashion Archives",
        src: "/audio/fashion-archives.m4a"
    },
    {
        id: "runway",
        title: "The Runway",
        src: "/audio/runway.m4a"
    },
    {
        id: "atelier",
        title: "Creative Atelier",
        src: "/audio/creative-atelier.m4a"
    }
];

// select music based on our current page
function getPageTrack(pathname) {
    if (pathname.startsWith("/brands")) return tracks[1];
    if (pathname.startsWith("/challenges")) return tracks[2];
    if (pathname.startsWith("/dashboard")) return tracks[3];

    return tracks[0];
}

// retrieve our saved music preferences
function getPreference(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

// manage our shared soundtrack
function MusicProvider({ children }) {
    const { pathname } = useLocation();
    const audioRef = useRef(null);
    const fadeRef = useRef(null);
    const requestRef = useRef(0);
    const trackRef = useRef(getPageTrack(pathname));

    const [currentTrack, setCurrentTrack] = useState(
        () => getPageTrack(pathname)
    );
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(() => {
        const saved = getPreference("coutureVolume", 0.25);

        return typeof saved === "number"
            ? Math.max(0, Math.min(1, saved))
            : 0.25;
    });
    const [isMuted, setIsMuted] = useState(
        () => getPreference("coutureMuted", false) === true
    );
    const [musicEnabled, setMusicEnabled] = useState(
        () => getPreference("coutureMusicEnabled", true) !== false
    );
    const [error, setError] = useState("");

    // keep our audio settings available to playback functions
    const settingsRef = useRef({
        volume,
        isMuted,
        musicEnabled
    });

    // save our music preferences
    useEffect(() => {
        settingsRef.current = { volume, isMuted, musicEnabled };

        const audio = audioRef.current;

        if (audio) {
            audio.muted = isMuted;

            if (!fadeRef.current) {
                audio.volume = volume;
            }
        }

        try {
            localStorage.setItem("coutureVolume", JSON.stringify(volume));
            localStorage.setItem("coutureMuted", JSON.stringify(isMuted));
            localStorage.setItem(
                "coutureMusicEnabled",
                JSON.stringify(musicEnabled)
            );
        } catch {
            // allow music to work when storage is unavailable
        }
    }, [volume, isMuted, musicEnabled]);

    // attempt playback without displaying an activation prompt
    const playMusic = useCallback(async () => {
        const audio = audioRef.current;

        if (!audio || !settingsRef.current.musicEnabled) return;

        try {
            await audio.play();
            setError("");
        } catch (playError) {
            if (
                playError.name !== "NotAllowedError" &&
                playError.name !== "AbortError"
            ) {
                setError("Unable to play music. Please try again.");
            }
        }
    }, []);

    // fade our soundtrack volume
    const fadeVolume = useCallback((target, onComplete) => {
        const audio = audioRef.current;

        if (!audio) return;

        clearInterval(fadeRef.current);

        const start = audio.volume;
        const steps = 10;
        let step = 0;

        fadeRef.current = setInterval(() => {
            step++;

            audio.volume = Math.max(
                0,
                Math.min(1, start + (target - start) * (step / steps))
            );

            if (step >= steps) {
                clearInterval(fadeRef.current);
                fadeRef.current = null;
                onComplete?.();
            }
        }, 35);
    }, []);

    // change our soundtrack with a smooth transition
    const selectTrack = useCallback((trackId) => {
        const nextTrack = tracks.find((track) => track.id === trackId);
        const audio = audioRef.current;

        if (!nextTrack || !audio || nextTrack.id === trackRef.current.id) {
            return;
        }

        const requestId = ++requestRef.current;

        clearInterval(fadeRef.current);
        fadeRef.current = null;

        const switchTrack = async () => {
            if (requestId !== requestRef.current) return;

            audio.pause();
            audio.src = nextTrack.src;

            trackRef.current = nextTrack;
            setCurrentTrack(nextTrack);
            setError("");

            if (!settingsRef.current.musicEnabled) {
                audio.volume = settingsRef.current.volume;
                return;
            }

            audio.volume = 0;

            await playMusic();

            if (requestId !== requestRef.current) return;

            if (!audio.paused && settingsRef.current.musicEnabled) {
                fadeVolume(settingsRef.current.volume);
            } else {
                audio.volume = settingsRef.current.volume;
            }
        };

        if (audio.paused) {
            switchTrack();
        } else {
            fadeVolume(0, switchTrack);
        }
    }, [fadeVolume, playMusic]);

    // attempt autoplay and retry after our first interaction
    useEffect(() => {
        const audio = audioRef.current;

        if (audio && !audio.getAttribute("src")) {
            audio.src = trackRef.current.src;
        }

        const autoplayTimer = setTimeout(() => {
            playMusic();
        }, 0);

        function resumeAfterInteraction(event) {
            if (!event.isTrusted) return;

            if (
                event.target instanceof Element &&
                event.target.closest(".music-player")
            ) {
                return;
            }

            const audio = audioRef.current;

            if (
                settingsRef.current.musicEnabled &&
                audio?.paused &&
                !fadeRef.current
            ) {
                playMusic();
            }
        }

        window.addEventListener("click", resumeAfterInteraction);
        window.addEventListener("keydown", resumeAfterInteraction);

        return () => {
            clearTimeout(autoplayTimer);

            window.removeEventListener("click", resumeAfterInteraction);
            window.removeEventListener("keydown", resumeAfterInteraction);

            clearInterval(fadeRef.current);
            fadeRef.current = null;
        };

    }, [playMusic]);

    // update our music when the page changes
    useEffect(() => {
        selectTrack(getPageTrack(pathname).id);
    }, [pathname, selectTrack]);

    // allow visitors to pause or resume music
    async function toggleMusic() {
        const audio = audioRef.current;

        if (!audio) return;

        clearInterval(fadeRef.current);
        fadeRef.current = null;
        requestRef.current++;

        setError("");

        if (!audio.paused) {
            settingsRef.current.musicEnabled = false;
            setMusicEnabled(false);
            audio.pause();
            audio.volume = settingsRef.current.volume;
            return;
        }

        settingsRef.current.musicEnabled = true;
        setMusicEnabled(true);
        audio.volume = settingsRef.current.volume;

        await playMusic();
    }

    // toggle our mute setting
    function toggleMute() {
        setIsMuted((previous) => !previous);
    }

    const value = {
        tracks,
        currentTrack,
        isPlaying,
        volume,
        isMuted,
        error,
        toggleMusic,
        selectTrack,
        setVolume,
        toggleMute
    };

    return (
        <MusicContext.Provider value={value}>
            {children}

            <audio
                ref={audioRef}
                loop
                preload="auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => {
                    setIsPlaying(false);
                    setError("The soundtrack could not be loaded.");
                }}
            />
        </MusicContext.Provider>
    );
}

export default MusicProvider;
