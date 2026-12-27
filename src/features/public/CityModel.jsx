import { memo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Construction,
  Lightbulb,
  Droplets,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
/** @type {[string,string,import("lucide-react").LucideIcon,number,number][]} */
const places = [
  ["roads", "catRoads", Construction, 48, 72],
  ["streetlights", "catStreetlights", Lightbulb, 22, 40],
  ["water", "catWater", Droplets, 75, 43],
];
const copy = {
  en: [
    "Explore the city",
    "Start report",
    "Where is the issue?",
    "Street or landmark (optional)",
    "Continue to report",
    "Choose a marker to start a report",
  ],
  hi: [
    "शहर देखें",
    "रिपोर्ट शुरू करें",
    "समस्या कहाँ है?",
    "सड़क या लैंडमार्क (वैकल्पिक)",
    "आगे बढ़ें",
    "रिपोर्ट के लिए चिह्न चुनें",
  ],
  te: [
    "నగరం చూడండి",
    "నివేదించండి",
    "సమస్య ఎక్కడ ఉంది?",
    "వీధి లేదా గుర్తు (ఐచ్ఛికం)",
    "కొనసాగించండి",
    "నివేదించడానికి గుర్తు ఎంచుకోండి",
  ],
};
function Tower({ x, y, w, h, tone = 0 }) {
  const [light, shade, roof] = [
    ["#ffefbc", "#bd914e", "#fff9db"],
    ["#b9e0c1", "#578b77", "#eaf6da"],
    ["#6ab39a", "#276557", "#b9e6ca"],
  ][tone];
  const rows = Math.floor((h - 10) / 16);
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <path
        d={"M0 0l" + w + " -" + w / 2 + " 32 9 -" + w + " " + w / 2 + "Z"}
        fill="#092718"
        opacity=".27"
      />
      {[-1, 1].map((d) => (
        <g key={d} transform={"matrix(" + d + " -.5 0 1 0 0)"}>
          <rect y={-h} width={w} height={h} fill={d === 1 ? shade : light} />
          {Array.from({ length: rows }, (_, r) => (
            <g key={r}>
              {[0.15, 0.44, 0.73].map((v, j) => (
                <rect
                  key={v}
                  x={v * w}
                  y={-h + 8 + 16 * r}
                  width={w * 0.14}
                  height={8}
                  rx="1"
                  fill={(j + r + tone) % 4 === 0 ? "#ffda76" : "#16483e"}
                />
              ))}
            </g>
          ))}
          <rect y={-h} height="4" width={w} fill="#fff" opacity=".4" />
        </g>
      ))}
      <path
        transform={"translate(0 -" + h + ")"}
        d={
          "M0 0L" +
          w +
          " -" +
          w / 2 +
          " 0 -" +
          w +
          " -" +
          w +
          " -" +
          w / 2 +
          "Z"
        }
        fill={roof}
      />
      <path
        transform={"translate(0 -" + h + ") scale(" + w / 40 + ")"}
        d="M-23 -20L0 -32 23 -20 0 -8Z"
        fill={shade}
        opacity=".6"
      />
    </g>
  );
}
function Tree({ x, y, i }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <ellipse rx="18" ry="6" fill="#133e32" opacity=".25" />
      <path d="M0 0V-28" stroke="#79532c" strokeWidth="5" />
      <ellipse cy="-32" rx="14" ry="23" fill={i % 2 ? "#297855" : "#5d974e"} />
      <ellipse
        cx="-5"
        cy="-37"
        rx="9"
        ry="17"
        fill={i % 2 ? "#7cb967" : "#a6cb66"}
      />
    </g>
  );
}
const Model = memo(function Model() {
  return (
    <svg viewBox="0 0 600 450" aria-hidden="true" className="model">
      <defs>
        <linearGradient id="lawn" x2="0.6" y2="1">
          <stop stopColor="#daecad" />
          <stop offset="1" stopColor="#78b787" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#477d5d" />
          <stop offset="0.5" stopColor="#305e49" />
          <stop offset=".51" stopColor="#204b3b" />
          <stop offset="1" stopColor="#163a2e" />
        </linearGradient>
      </defs>
      <path fill="url(#edge)" d="M20 267L300 127 580 267V289L300 429 20 289Z" />
      <path
        fill="url(#lawn)"
        stroke="#deebbc"
        strokeWidth="3"
        d="M20 267L300 127 580 267 300 407Z"
      />
      <g transform="matrix(1 .5 -1 .5 300 127)">
        <path d="M0 140H280 M140 0V280" stroke="#f4e8c5" strokeWidth="54" />
        <path d="M0 140H280 M140 0V280" stroke="#385355" strokeWidth="40" />
        <path
          d="M0 140H116 M164 140H280 M140 0V116 M140 164V280"
          stroke="#fff8d4"
          strokeWidth="2"
          strokeDasharray="10 8"
        />
        {[110, 168].map((v) => (
          <path
            key={v}
            d={"M" + v + " 124v32 M124 " + v + "h32"}
            stroke="#fff"
            strokeDasharray="3 3"
            strokeWidth="7"
          />
        ))}
        <rect
          x="177"
          y="24"
          width="80"
          height="65"
          rx="23"
          fill="#65b8ae"
          stroke="#c0ece3"
          strokeWidth="5"
        />
        <path
          d="M187 58h32m8 10h17m-29-25h22"
          stroke="#e5fefa"
          strokeWidth="3"
        />
      </g>
      <Tower x={301} y={184} w={39} h={125} tone={2} />
      <Tower x={243} y={210} w={37} h={88} />
      <Tower x={349} y={218} w={35} h={88} tone={1} />
      <Tower x={294} y={235} w={34} h={55} tone={2} />
      <Tower x={151} y={268} w={43} h={60} />
      <Tower x={207} y={287} w={29} h={45} tone={1} />
      {[
        [212, 219],
        [383, 222],
        [96, 270],
        [148, 298],
        [186, 314],
        [245, 351],
        [367, 345],
        [417, 306],
        [490, 246],
        [514, 267],
        [461, 304],
        [401, 239],
      ].map(([x, y], i) => (
        <Tree key={i} {...{ x, y, i }} />
      ))}
      <path
        d="M143 294v-84q0-12 12-12h11"
        fill="none"
        stroke="#184436"
        strokeWidth="5"
      />
      <ellipse cx="165" cy="200" rx="10" ry="5" fill="#ffdc7b" />
      <g className="car">
        <path d="M0 0l14 -7 23 11v8l-14 7L0 8z" fill="#be8033" />
        <path d="M0 0l14 -7 23 11-14 7z" fill="#ffdd74" />
        <path d="M7 -1l10 -5 13 7-10 5z" fill="#234d47" />
        <path d="M10 -3l8 -4 8 4-8 4z" fill="#fff1cc" />
      </g>
      <g className="car second">
        <path d="M0 0l14 7 23-11v8l-23 11L0 8z" fill="#849f9c" />
        <path d="M0 0l14 7 23-11-14-7z" fill="#fff9df" />
        <path d="M7 0l10 4 13-7-10-4z" fill="#234d47" />
      </g>
    </svg>
  );
});
export default function CityModel({ counts, loading }) {
  const { t, lang } = useLanguage(),
    navigate = useNavigate();
  const [index, select] = useState(0),
    [paused, pause] = useState(false);
  const dialog = useRef(null),
    [id, key, Icon] = places[index],
    labels = copy[lang];
  return (
    <section
      className={"district" + (paused ? " paused" : "")}
      aria-label={labels[0]}
    >
      <div className="district-top">
        <span>{labels[5]}</span>
        <button
          className="pause"
          aria-label={paused ? "Play" : "Pause"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      <div className="block-map">
        <Model />
        {places.map(([slug, label, SymbolIcon, x, y], i) => (
          <button
            key={slug}
            className="pin"
            style={{ left: x + "%", top: y + "%" }}
            aria-label={t(label)}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <SymbolIcon size={21} />
          </button>
        ))}
      </div>
      <div className="dock">
        <button aria-label="Previous" onClick={() => select((index + 2) % 3)}>
          <ChevronLeft />
        </button>
        <div key={id} aria-live="polite">
          <b>{t(key)}</b>
          <small>
            {loading ? "…" : counts[id] || 0} {t("reports")}
          </small>
        </div>
        <button aria-label="Next" onClick={() => select((index + 1) % 3)}>
          <ChevronRight />
        </button>
        <button className="start" onClick={() => dialog.current.showModal()}>
          {labels[1]} <ArrowRight size={18} />
        </button>
      </div>
      <dialog ref={dialog} className="wizard">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const address = String(
              new FormData(e.currentTarget).get("address"),
            ).trim();
            navigate(
              "/citizen?category=" +
                id +
                (address ? "&address=" + encodeURIComponent(address) : ""),
            );
          }}
        >
          <button
            aria-label="Close"
            type="button"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <Icon size={32} />
          <strong>{t(key)}</strong>
          <label htmlFor="quick-location">{labels[2]}</label>
          <div>
            <MapPin size={18} />
            <input
              name="address"
              id="quick-location"
              maxLength={180}
              placeholder={labels[3]}
            />
          </div>
          <button className="start">
            {labels[4]} <ArrowRight />
          </button>
        </form>
      </dialog>
    </section>
  );
}
