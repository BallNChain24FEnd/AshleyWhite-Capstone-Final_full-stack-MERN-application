// bring in our React hook and music hook
import { useState } from "react";
import useMusic from "../hooks/useMusic";

// display our global soundtrack controls
function MusicPlayer() {
    const {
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
    } = useMusic();

    const [expanded, setExpanded] = useState(false);

    return (
        <aside className="music-player" aria-label="Couture soundtrack">
            <div className="music-player-header">
                <span className="music-symbol" aria-hidden="true">
                    ♫
                </span>

                <div className="music-information">
                    <p className="music-label">Couture Soundtrack</p>
                    <p className="music-title">{currentTrack.title}</p>

                    <span className="music-status">
                        {isPlaying ? "Now playing" : "Music paused"}
                    </span>
                </div>

                <button
                    type="button"
                    className="music-play-button"
                    onClick={toggleMusic}
                    aria-label={isPlaying ? "Pause music" : "Play music"}
                >
                    {isPlaying ? "Ⅱ" : "▶"}
                </button>

                <button
                    type="button"
                    className="music-expand-button"
                    onClick={() => setExpanded((previous) => !previous)}
                    aria-label={expanded ? "Collapse player" : "Expand player"}
                    aria-expanded={expanded}
                    aria-controls="music-controls"
                >
                    {expanded ? "−" : "+"}
                </button>
            </div>

            {expanded && (
                <div className="music-controls" id="music-controls">
                    <label htmlFor="soundtrack" className="music-label">
                        Select Soundtrack
                    </label>

                    <select
                        id="soundtrack"
                        className="form-control"
                        value={currentTrack.id}
                        onChange={(event) => selectTrack(event.target.value)}
                    >
                        {tracks.map((track) => (
                            <option key={track.id} value={track.id}>
                                {track.title}
                            </option>
                        ))}
                    </select>

                    <div className="music-volume">
                        <button
                            type="button"
                            className="music-mute-button"
                            onClick={toggleMute}
                            aria-label={isMuted ? "Unmute music" : "Mute music"}
                        >
                            {isMuted ? "Unmute" : "Mute"}
                        </button>

                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={(event) => setVolume(Number(event.target.value))}
                            aria-label="Music volume"
                        />

                        <span>
                            {isMuted ? 0 : Math.round(volume * 100)}%
                        </span>
                    </div>
                </div>
            )}

            {error && (
                <p className="music-error" role="alert">
                    {error}
                </p>
            )}
        </aside>
    );
}

export default MusicPlayer;
