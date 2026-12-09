import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GalleryVerticalEnd } from "lucide-react";
import "./Gallery.css";

interface GalleryProps {
  theme: "light" | "dark";          // still here if you need it elsewhere
  onOpenGalleryPage: () => void;
}

export function Gallery({ theme, onOpenGalleryPage }: GalleryProps) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-20% 0px" });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 250);
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "var(--gallery-bg)",
        color: "var(--gallery-text)",
        position: "relative",
        overflow: "hidden",
        paddingTop: "40px",
        boxSizing: "border-box",
        fontFamily: "Poppins, sans-serif",
        transition: "background-color 0.35s ease, color 0.35s ease",
      }}
    >
      {/* ===== TITLE ===== */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={loaded && isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="gallery-section-title"
      >
        My{" "}
        <span
          style={{
            background: "linear-gradient(90deg,#ffffff,#8e44fd)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Gallery
        </span>
      </motion.h1>

      {/* ===== HERO IMAGE + CONTENT ===== */}
      <div className="gallery-hero-wrapper">
        {/* IMAGE ZOOM-IN ON LOAD */}
        <motion.img
          src="./1 (2).jpg"
          alt="hero"
          initial={{ scale: 2, opacity: 0 }}
          animate={loaded && isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(var(--gallery-img-brightness))",
            transition: "filter 0.35s ease",
          }}
        />

        {/* TEXT + BUTTON ENTRANCE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={loaded && isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="gallery-overlay-text"
        >
          <h2 className="gallery-overlay-title">
            <GalleryVerticalEnd size={40} />
            A Journey Captured in Frames
          </h2>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={loaded && isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.7 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            className="gallery-cta-btn"
            onClick={onOpenGalleryPage}
          >
            View My Gallery →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
