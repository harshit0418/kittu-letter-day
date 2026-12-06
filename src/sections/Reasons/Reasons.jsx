import { useState } from "react";
import { Heart, Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { reasons } from "../../data/reasons";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./Reasons.css";
export default function Reasons() {
  const [open, setOpen] = useState(null);
  const reveal = useScrollReveal();
  return (
    <section className="chapter reasons">
      <div className="wrap reason-layout">
        <div>
          <p className="postal">From my diary</p>
          <h2>Little things that make you my favourite person.</h2>
          <p className="hand">Pick a note, meri jaan.</p>
        </div>
        <motion.div className="notebook" {...reveal}>
          {reasons.map(([title, body], i) => (
            <div className="leaf" key={title}>
              <button
                aria-expanded={open === i}
                aria-controls={"reason-" + i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <Heart aria-hidden="true" size={17} />
                {title}
                {open === i ? <Minus size={16} /> : <Plus size={16} />}
              </button>
              <div id={"reason-" + i} hidden={open !== i}>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
