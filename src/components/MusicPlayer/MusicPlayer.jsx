import { useRef, useState } from "react";
import { Music2, Pause, Volume2, VolumeX } from "lucide-react";
import { music } from "../../data/letterContent";
import { assetPath } from "../../utils/assetPaths";
import "./MusicPlayer.css";

export default function MusicPlayer() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);
  async function togglePlay() {
    if (!audio.current.paused) return audio.current.pause();
    setError(false);
    try {
      await audio.current.play();
    } catch {
      setError(true);
    }
  }
  return (
    <div className="player">
      <audio
        ref={audio}
        src={assetPath(music.path)}
        loop
        preload="none"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setError(true);
          setPlaying(false);
        }}
      />
      <button
        onClick={togglePlay}
        aria-label={playing ? "Pause music" : "Play music"}
        title={music.title}
      >
        {playing ? <Pause size={16} /> : <Music2 size={16} />}
        <span>{playing ? "Playing" : "Play music"}</span>
      </button>
      <button
        className="mute"
        onClick={() => setMuted(!muted)}
        aria-label={muted ? "Unmute music" : "Mute music"}
        aria-pressed={muted}
      >
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      {error && <small role="status">Music couldn’t play. Tap to retry.</small>}
    </div>
  );
}
