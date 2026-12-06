import { HeartBurst } from "../FloatingDecorations/FloatingDecorations";
import { Heart } from "lucide-react";
import { nickname } from "../../data/letterContent";
import kitkat from "../../assets/kitkat.svg";
import annotationArrow from "../../assets/annotation-arrow.svg";
import "./Envelope.css";

function Cosmos({ x, y, scale = 1, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path
            d="M0 1C-6-2-15-13-13-23Q-12-28-9-25Q-7-33-3-28Q0-35 3-28Q10-32 9-23C12-17 7-5 0 1Z"
            fill={["#e5ad35", "#f7d765", "#efc64b"][i % 3]}
            stroke="#af8435"
            strokeWidth=".8"
          />
          <path
            d="M0-2Q-5-11-7-21M1-5Q3-14 3-23"
            fill="none"
            stroke="#c89542"
            strokeWidth="1"
          />
        </g>
      ))}
      <circle r="6.5" fill="#b38651" />
      <circle r="3.6" fill="#eac373" />
    </g>
  );
}
export function Bouquet() {
  return (
    <svg className="bouquet" viewBox="0 0 175 225" aria-hidden="true">
      <g fill="none" stroke="#6f8166" strokeWidth="2.7" strokeLinecap="round">
        <path d="M109 214Q106 142 55 69M109 214Q128 114 108 41M110 217Q123 161 149 109M102 190Q71 154 27 120M111 212Q82 129 87 97" />
      </g>
      <g fill="#95a184" stroke="#707f66" strokeWidth="1">
        <path d="M86 130q-26-6-32-24 24 5 32 24M95 156q8-23 5-39-13 21-5 39M118 109q21-18 21-37-19 13-21 37M119 145q-14-11-18-30 16 11 18 30M131 150q18-3 28-19-19 2-28 19M62 145q-18 2-30-7 17-2 30 7M83 168q-1-20-16-34 0 20 16 34" />
      </g>
      <Cosmos x={52} y={65} scale={0.94} angle={-13} />
      <Cosmos x={108} y={36} scale={0.82} angle={19} />
      <Cosmos x={149} y={99} scale={0.62} />
      <Cosmos x={27} y={118} scale={0.42} />
      <Cosmos x={88} y={91} scale={0.48} />
    </svg>
  );
}
export default function Envelope({ opening, onOpen }) {
  return (
    <button
      className={"mail-art" + (opening ? " opening" : "")}
      onClick={onOpen}
      aria-label={"Open the envelope for " + nickname}
      disabled={opening}
    >
      {opening && <HeartBurst />}
      <span className="graph-scrap" aria-hidden="true" />
      <Bouquet />
      <span className="airmail" aria-hidden="true">
        <span className="mail-paper" />
        <span className="flap" />
        <span className="bottomfold" />
        <span className="wax">
          <Heart size={34} strokeWidth={1.6} />
        </span>
        <span className="address">
          To {nickname}
          <i>♡</i>
        </span>
      </span>
      <img className="envelope-treat" src={kitkat} alt="" />
      <span className="postage" aria-hidden="true">
        <span>LOVE POST</span>
        <svg viewBox="0 0 65 52">
          <path
            d="M32 48Q32 28 26 17M31 42Q40 30 47 22"
            fill="none"
            stroke="#667959"
            strokeWidth="2"
          />
          <path
            d="M31 40q-13-2-17-13 13 0 17 13m3-2q12-1 17-9-12-1-17 9"
            fill="#899c76"
          />
          <Cosmos x={25} y={16} scale={0.48} />
          <Cosmos x={47} y={20} scale={0.32} />
        </svg>
        <small>FOREVER</small>
      </span>
      <span className="postmark" aria-hidden="true">
        LOVE MAIL<b>♡</b>AIR POST
      </span>
      <span className="tape graph-tape" aria-hidden="true" />
      <span className="annotation" aria-hidden="true">
        <img src={annotationArrow} alt="" />
        sealed with love
      </span>
    </button>
  );
}
