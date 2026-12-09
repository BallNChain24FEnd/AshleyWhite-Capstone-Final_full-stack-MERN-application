// bring in our React hooks and music context
import { useEffect, useRef, useState } from "react";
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

// manage our shared soundtrack
function MusicProvider({ children }) {
    const audioRef = useRef(null);

    const [currentTrack, setCurrentTrack] = useState(tracks[0]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.25);
    const [isMuted, setIsMuted] = useState(false);
    const [error, setError] = useState("");

    // update our audio volume and mute settings
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
            audioRef.current.muted = isMuted;
        }
    }, [volume, isMuted]);

    // start or pause our soundtrack
    async function toggleMusic() {
        const audio = audioRef.current;

        if (!audio) return;

        setError("");

        if (!audio.paused) {
            audio.pause();
            return;
        }

        try {
            await audio.play();
        } catch {
            setError("Unable to play music. Please try again.");
        }
    }

    // change our soundtrack
    async function selectTrack(trackId) {
        const nextTrack = tracks.find(
            (track) => track.id === trackId
        );

        const audio = audioRef.current;

        if (!nextTrack || !audio || nextTrack.id === currentTrack.id) {
            return;
        }

        const wasPlaying = !audio.paused;

        audio.pause();
        audio.src = nextTrack.src;

        setCurrentTrack(nextTrack);
        setError("");

        if (wasPlaying) {
            try {
                await audio.play();
            } catch {
                setError("Unable to play the selected soundtrack.");
            }
        }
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
                src={tracks[0].src}
                loop
                preload="none"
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
