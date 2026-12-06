import { MailOpen, Heart, Send } from "lucide-react";
import Envelope from "../../components/Envelope/Envelope";
import FloatingDecorations, { HeartBurst } from "../../components/FloatingDecorations/FloatingDecorations";
import { nickname, story } from "../../data/letterContent";
import "./Welcome.css";
export default function Welcome({ opening, onOpen }) {
  return (
    <section className="welcome">
      <FloatingDecorations />
      <div className="wrap welcome-grid">
        <div className="intro">
          <div className="postal occasion">
            <span /> Letter Writing Day
          </div>
          <h1>
            A letter for
            <br />
            <em>{nickname}.</em>
            <Heart className="title-heart" aria-hidden="true" />
          </h1>
          <p className="intro-text">{story.welcome.intro}</p>
          <button className="primary heart-source" onClick={onOpen} disabled={opening}>
            {opening && <HeartBurst />}
            <MailOpen size={19} />
            {opening ? "Opening…" : story.welcome.button}
          </button>
          <p className="hand ps">{story.welcome.aside}</p>
        </div>
        <Envelope opening={opening} onOpen={onOpen} />
      </div>
      <footer className="wrap delivery">
        <span>
          <Send size={14} /> From me
        </span>
        <i />
        <Heart size={12} fill="currentColor" />
        <i />
        <span>To {nickname}</span>
      </footer>
    </section>
  );
}
