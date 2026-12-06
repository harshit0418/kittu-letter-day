import { useEffect, useRef, useState } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { MarginHearts } from "./components/FloatingDecorations/FloatingDecorations";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer";
import Welcome from "./sections/Welcome/Welcome";
import LoveLetter from "./sections/LoveLetter/LoveLetter";
import Memories from "./sections/Memories/Memories";
import Reasons from "./sections/Reasons/Reasons";
import DistanceApology from "./sections/DistanceApology/DistanceApology";
import Shayari from "./sections/Shayari/Shayari";
import FinalSurprise from "./sections/FinalSurprise/FinalSurprise";
import { assetPath } from "./utils/assetPaths";
import { nickname } from "./data/letterContent";

export default function App() {
  const [phase, setPhase] = useState("sealed");
  const reduced = useReducedMotion();
  const timer = useRef();
  useEffect(() => {
    document.title = "Love Post · A letter for " + nickname;
    return () => clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    if (phase === "open") {
      const title = document.getElementById("letter-heading");
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [phase]);
  function openEnvelope() {
    if (phase !== "sealed") return;
    setPhase("opening");
    timer.current = setTimeout(() => setPhase("open"), reduced ? 0 : 730);
  }
  return (
    <MotionConfig reducedMotion="user">
      <header className="bar">
        <div className="wrap barinner">
          <div className="mast">
            <img src={assetPath("favicon.svg")} alt="" /> Love Post
          </div>
          <MusicPlayer />
        </div>
      </header>
      <main>
        {phase !== "open" ? (
          <Welcome opening={phase === "opening"} onOpen={openEnvelope} />
        ) : (
          <div className="journey">
            <MarginHearts />
            <LoveLetter />
            <Memories />
            <Reasons />
            <DistanceApology />
            <Shayari />
            <FinalSurprise />
          </div>
        )}
      </main>
    </MotionConfig>
  );
}
