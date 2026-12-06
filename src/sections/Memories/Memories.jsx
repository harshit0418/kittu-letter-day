import { useState } from "react";
import { Camera } from "lucide-react";
import { motion } from "framer-motion";
import { memories } from "../../data/memories";
import { assetPath } from "../../utils/assetPaths";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./Memories.css";
function Print({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="polaroid">
      <span className="tape" />
      {failed ? (
        <div className="photo-fallback" role="img" aria-label="Photo space">
          <Camera />
        </div>
      ) : (
        <img
          loading="lazy"
          width="660"
          height="1174"
          src={assetPath(item.src)}
          alt={item.alt}
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}
export default function Memories() {
  const reveal = useScrollReveal();
  return (
    <section className="chapter album">
      <div className="wrap">
        <div className="chapter-title">
          <p className="postal">The photo album</p>
          <h2>Our little world.</h2>
        </div>
        <motion.div className="prints" {...reveal}>
          {memories.map((item) => (
            <Print key={item.src} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
