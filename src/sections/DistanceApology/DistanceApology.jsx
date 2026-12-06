import { MoonStar, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";
import { story } from "../../data/letterContent";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./DistanceApology.css";
export default function DistanceApology() {
  const reveal = useScrollReveal();
  return (
    <section className="chapter distance">
      <div className="wrap sky-letter">
        <div className="sky" aria-hidden="true">
          <MoonStar size={58} />
          <Sparkles size={18} />
          <Star size={14} />
        </div>
        <motion.div {...reveal}>
          <h2>{story.distance.title}</h2>
          {story.distance.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
