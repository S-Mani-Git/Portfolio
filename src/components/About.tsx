import { useEffect, useRef, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Code, Timer, Cpu } from "lucide-react";
import "./About.css";

/* =====================================================
   MOBILE DETECTION HOOK
   Returns true when window width ≤ 992px.
   Avoids running desktop scroll math on mobile.
===================================================== */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 992
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 992px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isMobile;
}

/* =====================================================
   FRAMER MOTION VARIANTS  (mobile animations)
===================================================== */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -70 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: 70 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const counterVariant: Variants = {
  hidden: { opacity: 0, scale: 0.75 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const hobbyVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export function About() {
  const isMobile = useIsMobile();

  /* ── desktop state ── */
  const [scrollProgress, setScrollProgress] = useState(0);
  const [titleVisible, setTitleVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const [extraVisible, setExtraVisible] = useState(false);
  const [hobbiesVisible, setHobbiesVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const infoRef      = useRef<HTMLDivElement>(null);
  const extraRef     = useRef<HTMLDivElement>(null);

  /* ── counters shared ── */
  const counters = [
    { icon: Code,  label: "Projects Completed",        value: 5  },
    { icon: Timer, label: "Years Experience in AI",    value: 3  },
    { icon: Cpu,   label: "Technologies Mastered",     value: 10 },
  ];
  const [countValues, setCountValues] = useState(counters.map(() => 0));

  /* =====================================================
     DESKTOP EFFECTS  (all no-ops when isMobile === true)
  ===================================================== */

  /* title reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setTitleVisible(entry.isIntersecting),
      { threshold: 0.5 }
    );
    const intro = document.querySelector(".about-intro-screen");
    if (intro) observer.observe(intro);
    return () => observer.disconnect();
  }, []);

  /* image scroll — desktop only */
  useEffect(() => {
    if (isMobile) return;
    const NAVBAR_HEIGHT   = 80;
    const IMAGE_STOP_OFFSET = 60;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect     = containerRef.current.getBoundingClientRect();
      const scrolled = Math.max(0, NAVBAR_HEIGHT + IMAGE_STOP_OFFSET - rect.top);
      const progress = Math.min(scrolled / (window.innerHeight * 0.2), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  /* who am I reveal — desktop only */
  useEffect(() => {
    if (isMobile) return;
    let triggered = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          triggered = true;
          setTimeout(() => {
            setInfoVisible(true);
            setTimeout(() => {
              document.querySelector(".whoami-title")?.classList.add("type");
            }, 1000);
          }, 1000);
        } else if (!entry.isIntersecting) {
          triggered = false;
          setInfoVisible(false);
          document.querySelector(".whoami-title")?.classList.remove("type");
        }
      },
      { threshold: 0.7 }
    );

    if (infoRef.current) observer.observe(infoRef.current);
    return () => observer.disconnect();
  }, [isMobile]);

  /* extra reveal — desktop only */
  useEffect(() => {
    if (isMobile) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setExtraVisible(entry.isIntersecting);
        if (!entry.isIntersecting) setCountValues(counters.map(() => 0));
      },
      { threshold: 0.3 }
    );
    if (extraRef.current) observer.observe(extraRef.current);
    return () => observer.disconnect();
  }, [isMobile]);

  /* hobbies reveal — desktop only */
  useEffect(() => {
    if (isMobile) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHobbiesVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    const el = document.querySelector(".about-hobbies");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile]);

  /* counter animation — shared (desktop drives via extraVisible,
     mobile drives via its own inView ref in JSX) */
  const runCounters = () => {
    counters.forEach((counter, index) => {
      let start = 0;
      const interval = setInterval(() => {
        start++;
        setCountValues(prev => {
          const updated = [...prev];
          updated[index] = start;
          return updated;
        });
        if (start === counter.value) clearInterval(interval);
      }, 1500 / counter.value);
    });
  };

  useEffect(() => {
    if (!isMobile && extraVisible) runCounters();
  }, [extraVisible, isMobile]);

  /* =====================================================
     DESKTOP DERIVED VALUES
  ===================================================== */
  const NAVBAR_HEIGHT = 80;

  const getImageWidth = () =>
    scrollProgress < 0.8 ? 100 :
    scrollProgress < 0.6 ? 100 - ((scrollProgress - 0.4) / 0.2) * 50 :
    50;

  const getImageTransform = () =>
    scrollProgress < 0.2
      ? `translateY(${100 - (scrollProgress / 0.2) * 100 + NAVBAR_HEIGHT}px)`
      : `translateY(${NAVBAR_HEIGHT}px)`;

  const getTextOpacity = () =>
    scrollProgress < 0.4 ? 0 :
    scrollProgress < 0.6 ? (scrollProgress - 0.4) / 0.2 :
    1;

  /* =====================================================
     MOBILE InView REF for counter trigger
  ===================================================== */
  const mobileCounterRef = useRef<HTMLDivElement>(null);
  const counterInView    = useInView(mobileCounterRef, { once: false, margin: "-10% 0px" });
  const counterRan       = useRef(false);

  useEffect(() => {
    if (!isMobile) return;
    if (counterInView && !counterRan.current) {
      counterRan.current = true;
      runCounters();
    }
    if (!counterInView) counterRan.current = false;
  }, [counterInView, isMobile]);

  /* =====================================================
     RENDER
  ===================================================== */
  return (
    <section id="about" className="about-wrapper">

      {/* ── INTRO TITLE (same on desktop + mobile) ── */}
      <div className={`about-intro-screen ${titleVisible ? "show-title" : ""}`}>
        <h1>
          About <span className="grad">me?</span>
        </h1>
      </div>

      {/* ══════════════════════════════════════════════
          MOBILE LAYOUT  (≤ 992px)
          Framer Motion scroll-triggered animations:
            • image   → slides in from LEFT
            • text    → slides in from RIGHT
      ══════════════════════════════════════════════ */}
      {isMobile ? (
        <div className="about-scroll">
          <div className="about-sticky">

            {/* IMAGE — slides in from left */}
            <motion.div
              className="about-image"
              variants={slideLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-5% 0px" }}
            >
              <img src="./about.jpg" alt="SUBRAMANI" />
            </motion.div>

            {/* TEXT CARD — slides in from right */}
            <motion.div
              className="about-info info-show"
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-5% 0px" }}
            >
              <div className="info-inner">
                <h2 className="whoami-title">
                  <span>Get to Know Me</span>
                </h2>
                <h3>AI Developer | ML, DL & Generative AI | Building Intelligent Solutions</h3>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                >
                  I'm SUBRAMANI, an AI-focused developer passionate about building
                  intelligent, real-world solutions. I work across the AI stack —
                  from Machine Learning and Deep Learning foundations to developing
                  modern applications using Generative AI and intelligent systems.
                </motion.p>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  transition={{ delay: 0.1 }}
                >
                  Beyond programming, I explore modern UI/UX design, motion, and
                  interactive experiences to enhance how users engage with technology.
                </motion.p>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  transition={{ delay: 0.2 }}
                >
                  I hold a Master of Computer Applications (M.C.A.) and have built
                  hands-on projects in Deep Learning and AI systems. My technical
                  expertise includes Python, PyTorch, TensorFlow, and data
                  preprocessing.
                </motion.p>
              </div>
            </motion.div>

          </div>
        </div>

      ) : (
        /* ══════════════════════════════════════════════
            DESKTOP LAYOUT  (> 992px)
            Original sticky scroll animation — untouched
        ══════════════════════════════════════════════ */
        <div ref={containerRef} className="about-scroll">
          <div className="about-sticky">

            {/* IMAGE */}
            <div
              className="about-image"
              style={{
                width: `${getImageWidth()}%`,
                transform: getImageTransform(),
              }}
            >
              <img src="./about.jpg" alt="Profile" />
            </div>

            {/* INFO PANEL */}
            <div
              ref={infoRef}
              className={`about-info ${infoVisible ? "info-show" : ""}`}
              style={{
                opacity: infoVisible ? getTextOpacity() : 0,
                width: infoVisible
                  ? getImageWidth() > 60 ? "0%" : "50%"
                  : "0%",
              }}
            >
              <div className="info-inner">
                <h2 className="whoami-title">
                  <span>Get to Know Me</span>
                </h2>
                <h3>
                  AI Developer | ML, DL & Generative AI | Building Intelligent Solutions
                </h3>
                <p>
                  I'm SUBRAMANI, an AI-focused developer passionate about building
                  intelligent, real-world solutions. I work across the AI stack —
                  from Machine Learning and Deep Learning foundations to developing
                  modern applications using Generative AI and intelligent systems.
                  My goal is to transform complex ideas into scalable and impactful
                  solutions.
                </p>
                <p>
                  Beyond programming, I explore modern UI/UX design, motion, and
                  interactive experiences to enhance how users engage with technology.
                  I believe the future of software lies in combining intelligent
                  systems with intuitive design.
                </p>
                <p>
                  I hold a Master of Computer Applications (M.C.A.) and have built
                  hands-on projects in Deep Learning and AI systems. My technical
                  expertise includes Python, PyTorch, TensorFlow, data preprocessing,
                  and building AI-driven workflows.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ── COUNTERS ── */}
      {isMobile ? (
        <motion.div
          ref={mobileCounterRef}
          className="about-extra extra-show"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-10% 0px" }}
        >
          <div className="about-counters">
            {counters.map((c, i) => (
              <motion.div key={i} className="counter-box" variants={counterVariant}>
                <c.icon size={42} className="counter-icon" />
                <h3>{countValues[i]}+</h3>
                <p>{c.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : (
        <div
          ref={extraRef}
          className={`about-extra ${extraVisible ? "extra-show" : ""}`}
        >
          <div className="about-counters">
            {counters.map((c, i) => (
              <div key={i} className="counter-box">
                <c.icon size={42} className="counter-icon" />
                <h3>{countValues[i]}+</h3>
                <p>{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── HOBBIES ── */}
      {isMobile ? (
        <motion.div
          className="about-hobbies"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-5% 0px" }}
        >
          <motion.h2 variants={fadeUp}>Hobbies</motion.h2>
          <motion.div className="hobby-grid" variants={staggerContainer}>
            {["🎧 Listening to Music", "📷 Photography", "🎮 Gaming",
              "🏀 Sports & Fitness", "🏏 Playing Cricket"].map((h, i) => (
              <motion.div key={i} className="hobby" variants={hobbyVariant}>
                {h}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      ) : (
        <div
          className={`about-hobbies ${hobbiesVisible ? "hobbies-show" : "hobbies-hidden"}`}
        >
          <h2>Hobbies</h2>
          <div className="hobby-grid">
            {["🎧 Listening to Music", "📷 Photography", "🎮 Gaming",
              "🏀 Sports & Fitness", "🏏 Playing Cricket"].map((h, i) => (
              <div key={i} className="hobby">{h}</div>
            ))}
          </div>
        </div>
      )}

    </section>
  );
}
