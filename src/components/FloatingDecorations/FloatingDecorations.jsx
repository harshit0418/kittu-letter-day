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

const burstOffsets = [
  [-43, -35, -22], [-21, -57, -12], [1, -68, 8], [23, -54, 18], [43, -34, 27],
];

export function HeartBurst() {
  return (
    <span className="heart-burst" aria-hidden="true">
      {burstOffsets.map(([x, y, angle]) => (
        <Heart key={x} style={{ "--x": x + "px", "--y": y + "px", "--tilt": angle + "deg" }} />
      ))}
    </span>
  );
}

export function MarginHearts() {
  return (
    <div className="margin-hearts" aria-hidden="true">
      <Heart /><Heart /><Heart /><Heart />
    </div>
  );
}
