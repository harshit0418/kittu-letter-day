import { motion } from "framer-motion";
import { story } from "../../data/letterContent";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { Bouquet } from "../../components/Envelope/Envelope";
import kitkat from "../../assets/kitkat.svg";
import "./LoveLetter.css";
export default function LoveLetter() {
  const reveal = useScrollReveal();
  return (
    <section
      className="chapter letter-section"
      aria-labelledby="letter-heading"
    >
      <div className="wrap">
        <div className="chapter-title">
          <p className="postal">The letter</p>
          <h2 id="letter-heading" className="reader-start" tabIndex="-1">
            Just for you.
          </h2>
        </div>
        <article className="stationery">
          <span className="tape" />
          <p className="salutation">{story.letter.greeting}</p>
          {story.letter.paragraphs.map((p, index) => (
            <motion.p key={p} {...reveal}>
              {index < 2 ? <strong>{p}</strong> : p}
            </motion.p>
          ))}
          <p className="signature">
            {story.letter.signature} <span aria-hidden="true">♡</span>
          </p>
          <figure className="letter-gift">
            <div className="letter-gift-art" aria-hidden="true">
              <Bouquet />
              <img src={kitkat} alt="" />
            </div>
            <figcaption>P.S. Yeh peele phool aur KitKat, dono tumhare. ♡</figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
