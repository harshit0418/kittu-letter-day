import { motion } from "framer-motion";
import { story } from "../../data/letterContent";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import SectionDivider from "../../components/SectionDivider/SectionDivider";
import "./Shayari.css";
export default function Shayari() {
  const reveal = useScrollReveal();
  return (
    <section className="chapter poem">
      <div className="wrap">
        <motion.div className="verse-paper" {...reveal}>
          <span className="tape" />
          <p className="postal">A verse in the margin</p>
          <h2>{story.poem.title}</h2>
          <div className="verse" lang="hi-Latn">
            {story.poem.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <SectionDivider />
        </motion.div>
      </div>
    </section>
  );
}
