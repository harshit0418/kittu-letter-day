import { Heart } from "lucide-react";
import "./SectionDivider.css";
export default function SectionDivider() {
  return (
    <div aria-hidden="true" className="divider">
      <Heart size={13} />
    </div>
  );
}
