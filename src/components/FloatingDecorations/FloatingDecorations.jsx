import { Heart, Sparkle } from "lucide-react";
import "./FloatingDecorations.css";
export default function FloatingDecorations() {
  return (
    <div className="floaters" aria-hidden="true">
      <Heart />
      <Sparkle />
      <Heart />
      <i />
      <i />
    </div>
  );
}
