import CityModel from "./CityModel";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

import { CardContainer } from "../../components/ui/CardContainer";
import { createPortal } from "react-dom";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import { useLanguage } from "../../context/LanguageContext";
import { STATUS_LABELS } from "../../constants/statuses";
const CATEGORY_CARDS = [
  { id: "roads", labelKey: "catRoads" },
  { id: "garbage", labelKey: "catGarbage" },
  { id: "streetlights", labelKey: "catStreetlights" },
  { id: "drainage", labelKey: "catDrainage" },
  { id: "water", labelKey: "catWater" },
  { id: "others", labelKey: "catOthers" },
];
const HOW_IT_WORKS = [
  { step: "1", titleKey: "step1Title", descKey: "step1Desc" },
  { step: "2", titleKey: "step2Title", descKey: "step2Desc" },
  { step: "3", titleKey: "step3Title", descKey: "step3Desc" },
  { step: "4", titleKey: "step4Title", descKey: "step4Desc" },
  { step: "5", titleKey: "step5Title", descKey: "step5Desc" },
];
const STATUS_KEY_MAP = {
  pending: "statusPending",
  assigned: "statusAssigned",
  in_progress: "statusInProgress",
  resolved: "statusResolved",
  reopened: "statusReopened",
};
import {
  RotateCcw,
  Construction,
  Trash2,
  Lightbulb,
  Waves,
  Droplets,
  MapPin,
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Search,
  Plus,
  MapPinned,
  ClipboardList,
  Clock3,
  LoaderCircle,
  CircleCheck,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BlurFade } from "../../components/ui/BlurFade";
const icons = [Construction, Trash2, Lightbulb, Waves, Droplets, MapPin];
const measures = [ClipboardList, Clock3, LoaderCircle, CircleCheck];
const recent = { en: "Latest reports", te: "తాజా ఫిర్యాదులు", hi: "हाल की शिकायतें" };
function Intro({ tag, lang, replay }) {
  const reduced = useReducedMotion();
  const [show, set] = useState(() => {
    try {
      return (
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        (replay || !sessionStorage.getItem("city-intro"))
      );
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem("city-intro", "1");
    } catch {
      /* private window */
    }
    const stage = document.querySelector(".city-shell");
    stage.classList.add("opening");
    if (replay)
      for (const animation of stage.getAnimations({ subtree: true })) {
        if (
          animation instanceof CSSAnimation &&
          [
            "drop",
            "mask",
            "rise",
            "photo-pan",
            "stat-in",
            "light-pass",
            "prompt",
          ].includes(animation.animationName)
        )
          animation.currentTime = 0;
      }
    const start = setTimeout(() => stage.classList.remove("opening"), 1500);
    const id = setTimeout(() => set(false), 2200);
    const skip = (e) => {
      if (e.key === "Escape" || e.key === "Tab") set(false);
    };
    window.addEventListener("keydown", skip);
    return () => {
      stage.classList.remove("opening");
      clearTimeout(start);
      clearTimeout(id);
      window.removeEventListener("keydown", skip);
    };
  }, [show, replay]);
  return show && !reduced
    ? createPortal(
        <div className="welcome">
          <img src="./garden.webp" alt="" />
          <strong>CitySeva</strong>
          <span>{tag}</span>
          <button onClick={() => set(false)}>
            {{ en: "Skip intro", hi: "आगे बढ़ें", te: "దాటవేయి" }[lang]} →
          </button>
        </div>,
        document.body,
      )
    : null;
}
// Adapted from Aceternity UI card-hover-effect installed with shadcn.
function Services({ counts, loading, t }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const reduced = useReducedMotion();
  return (
    <div className="services">
      {CATEGORY_CARDS.map(({ id, labelKey }, idx) => {
        const Icon = icons[idx];
        return (
          <CardContainer index={idx} key={id}>
            <Link
              to={"/citizen?category=" + id}
              onFocus={() => setHoveredIndex(idx)}
              onBlur={() => setHoveredIndex(null)}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <AnimatePresence>
                {!reduced && hoveredIndex === idx && (
                  <motion.span
                    className="highlight"
                    layoutId="hoverBackground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  />
                )}
              </AnimatePresence>
              <Icon />
              <ArrowUpRight size={18} />
              <b>{t(labelKey)}</b>
              <small>
                {loading ? "…" : counts[id] || 0} {t("reports")}
              </small>
            </Link>
          </CardContainer>
        );
      })}
    </div>
  );
}
export default function HomePage() {
  const navigate = useNavigate();
  const [filter, filterBy] = useState("total");
  const [page, setPage] = useState(0);
  const [stage, setStage] = useState(0);
  const [replay, setReplay] = useState(0);
  const { lang, t } = useLanguage();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trackRef, setTrackRef] = useState("");
  useEffect(() => {
    let active = true,
      unsubscribe;
    import("../../services/complaints").then(({ subscribeComplaints }) => {
      if (!active) return;
      unsubscribe = subscribeComplaints(
        (items) => {
          setComplaints(items);
          setLoading(false);
        },
        { status: "all" },
      );
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);
  const stats = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((c) => c.status === "pending").length;
    const inProgress = complaints.filter(
      (c) => c.status === "assigned" || c.status === "in_progress",
    ).length;
    const resolved = complaints.filter((c) => c.status === "resolved").length;
    return { total, pending, inProgress, resolved };
  }, [complaints]);
  const categoryCounts = useMemo(() => {
    const map = {};
    for (const item of complaints) {
      const key = (item.categoryId || "others").toLowerCase();
      map[key] = (map[key] || 0) + 1;
    }
    return map;
  }, [complaints]);
  const filtered = complaints.filter(
    (c) =>
      filter === "total" ||
      (filter === "inProgress"
        ? ["in_progress", "assigned"].includes(c.status)
        : c.status === filter),
  );
  const current = Math.min(
    page,
    Math.max(0, Math.ceil(filtered.length / 3) - 1),
  );
  function chooseFilter(key, scroll = false) {
    filterBy(key);
    setPage(0);
    if (scroll) {
      const target = document.getElementById("report-browser");
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    }
  }
  function handleTrackSubmit(e) {
    e.preventDefault();
    const clean = trackRef.trim();
    navigate(clean ? `/track?ref=${encodeURIComponent(clean)}` : "/track");
  }
  function getLocalizedStatus(status) {
    const key = STATUS_KEY_MAP[status];
    if (key) return t(key);
    return STATUS_LABELS[status] || status;
  }
  return (
    <AppShell title={t("home")}>
      <Intro key={replay} replay={replay} tag={t("tagline")} lang={lang} />
      <article className="civic" lang={lang}>
        <section className="vista">
          <picture>
            <img
              src="./charminar-1680.webp"
              srcSet="./charminar-768.webp 768w, ./charminar-1680.webp 1680w"
              sizes="100vw"
              fetchPriority="high"
              alt="Charminar in Hyderabad at dusk"
            />
          </picture>
          <div className="wrap">
            <div className="lead">
              <div className="eyebrow">
                {t("portalKicker").replace(/^—\s*/, "")}
              </div>
              <h1>
                <span>
                  <i>{t("heroTitle1")}</i>
                </span>
                <span>
                  <i>{t("heroTitle2")}</i>
                </span>
              </h1>
              <p>{t("heroSubtitle")}</p>
              <div className="actions">
                <Link to="/citizen">
                  <Plus size={21} />
                  {t("reportIssue")}
                </Link>
                <Link to="/track">
                  <Search size={18} />
                  {t("trackComplaint")}
                </Link>
              </div>
              <button
                className="replay"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "instant" });
                  setReplay((n) => n + 1);
                }}
              >
                <RotateCcw size={15} />
                {{ en: "Replay intro", te: "మళ్లీ చూడండి", hi: "फिर से देखें" }[lang]}
              </button>
            </div>
            <CityModel counts={categoryCounts} loading={loading} />{" "}
            <button
              className="down"
              aria-label={t("exploreCategory")}
              onClick={() =>
                document.querySelector(".metrics").scrollIntoView()
              }
            >
              <ArrowDown size={18} />
            </button>
          </div>
        </section>
        <div className="metrics" aria-busy={loading}>
          <div className="wrap">
            {Object.entries(stats).map(([key, n], i) => {
              const Icon = measures[i];
              return (
                <div key={key} style={{ animationDelay: 0.12 + i * 0.1 + "s" }}>
                  <button
                    className="metric-choice"
                    aria-label={t(key === "total" ? "totalIssues" : key)}
                    onClick={() => chooseFilter(key, true)}
                  >
                    <ArrowUpRight size={16} />
                  </button>
                  <Icon />
                  <strong>{loading ? "…" : n}</strong>
                  <span>{t(key === "total" ? "totalIssues" : key)}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="wrap">
          <BlurFade className="part">
            <div className="sectionline">
              <h2>{t("exploreCategory")}</h2>
              <Link to="/map">
                <MapPinned size={19} />
                {t("viewIssueMap")}
              </Link>
            </div>
            <Services counts={categoryCounts} loading={loading} t={t} />
          </BlurFade>
          <BlurFade className="split part">
            <div className="lookup">
              <h2>{t("trackComplaint")}</h2>
              <p>{t("trackSubtitle")}</p>
              <form onSubmit={handleTrackSubmit}>
                <input
                  aria-label={t("trackComplaint")}
                  placeholder={t("trackPlaceholder")}
                  value={trackRef}
                  onChange={(e) => setTrackRef(e.target.value)}
                />
                <button aria-label={t("search")}>
                  <ArrowRight />
                </button>
              </form>
            </div>
            <div className="reports" id="report-browser" tabIndex={-1}>
              <h2>{recent[lang]}</h2>
              <div className="filters">
                {Object.keys(stats).map((key) => (
                  <button
                    key={key}
                    aria-pressed={filter === key}
                    onClick={() => chooseFilter(key)}
                  >
                    {t(key === "total" ? "totalIssues" : key)} ·{" "}
                    {loading ? "…" : stats[key]}
                  </button>
                ))}
              </div>
              <div
                className="results"
                aria-live="polite"
                key={filter + current}
              >
                {filtered.slice(current * 3, current * 3 + 3).map((item) => (
                  <Link
                    key={item.id}
                    to={
                      "/track?ref=" + encodeURIComponent(item.refNumber || "")
                    }
                  >
                    <div>
                      <small>
                        {item.refNumber} · {getLocalizedStatus(item.status)}
                      </small>
                      <b>{item.title}</b>
                      <small>
                        {item.wardId} {item.locationLabel}
                      </small>
                    </div>
                    <ArrowUpRight />
                  </Link>
                ))}
                {!filtered.length && (
                  <p>{t(loading ? "loadingReports" : "noReportsYet")}</p>
                )}
              </div>
              {filtered.length > 3 && (
                <div className="pages">
                  <button
                    aria-label="Previous reports"
                    disabled={!current}
                    onClick={() => setPage(current - 1)}
                  >
                    <ChevronLeft />
                  </button>
                  {current + 1} / {Math.ceil(filtered.length / 3)}
                  <button
                    aria-label="Next reports"
                    disabled={(current + 1) * 3 >= filtered.length}
                    onClick={() => setPage(current + 1)}
                  >
                    <ChevronRight />
                  </button>
                </div>
              )}
            </div>
          </BlurFade>
          <section className="split part story">
            <BlurFade className="scene">
              <img
                loading="lazy"
                width="840"
                height="640"
                src="./market.webp"
                alt="Shops and traffic along a Hyderabad market street"
              />
              <div className="caption" key={stage}>
                <span>0{stage + 1} / 05</span>
                <strong>{t(HOW_IT_WORKS[stage].titleKey)}</strong>
                <progress
                  value={stage + 1}
                  max="5"
                  aria-label={t("howItWorks")}
                />
              </div>
            </BlurFade>
            <div>
              <h2>{t("howItWorks")}</h2>
              {HOW_IT_WORKS.map(({ step, titleKey, descKey }, i) => (
                <div className="phase" key={step}>
                  <button
                    aria-expanded={stage === i}
                    onClick={() => setStage(i)}
                  >
                    <span>0{step}</span>
                    {t(titleKey)}
                    <ChevronDown />
                  </button>
                  {stage === i && (
                    <div>
                      <p>{t(descKey)}</p>
                      <button onClick={() => setStage((i + 1) % 5)}>
                        {t(HOW_IT_WORKS[(i + 1) % 5].titleKey)}{" "}
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </AppShell>
  );
}
