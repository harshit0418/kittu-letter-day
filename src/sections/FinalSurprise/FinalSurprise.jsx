import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";
import { HeartBurst } from "../../components/FloatingDecorations/FloatingDecorations";
import { story } from "../../data/letterContent";
import "./FinalSurprise.css";
export default function FinalSurprise() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <section className="chapter finale">
      <div className="wrap final-inner">
        <Heart className="final-heart" size={34} />
        <h2>{story.final.title}</h2>
        <button
          className="primary heart-source"
          aria-expanded={open}
          aria-controls="final-note"
          onClick={() => setOpen(!open)}
        >
          {open && <HeartBurst />}
          <MailOpen size={18} />
          {open ? "Fold my note" : story.final.button}{" "}
          <span aria-hidden="true">♡</span>
        </button>
        <div id="final-note" hidden={!open}>
          {open && (
            <motion.article
              className="final-note"
              initial={reduced ? false : { opacity: 0, y: 15, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
            >
              <h3 className="hand">{story.final.greeting}</h3>
              {story.final.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="hand">{story.final.signature}</p>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
}
