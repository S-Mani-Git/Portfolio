import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import "./projects.css";

const PROJECTS = [
  {
    title: "🚁 Aerial Detection",
    desc: "Faster R-CNN + Using R-CNN to identify people an aerial view to rescue them from disaster in Real time.",
    ss: "/aerial.jpg",
    tech: ["TensorFlow", "Keras", "OpenCV", "Faster R-CNN"],
    live: "#",
    code: "#",
  },
  {
    title: "🍎 Fruit Detection Calorie Finder",
    desc: "Using CNN to identify fruits and calculate calories.",
    ss: "/fruit.png",
    tech: ["Python", "CNN", "Tensorflow", "Keras"],
    live: "#",
    code: "#",
  },
  {
    title: "📚 E-Book",
    desc: "E-book is a platform where you can read and download books.",
    ss: "/ebook.png",
    tech: ["Android Studio", "Java"],
    live: "#",
    code: "#",
  },

  {
    title: "🤖 Object Detection",
    desc: "Object Detection is a platform where you can detect objects.",
    ss: "/detection.png",
    tech: ["Python", "Tensorflow", "Keras"],
    live: "#",
    code: "#",
  },
  {
    title: "💼 Portfolio Website",
    desc: "Modern portfolio built with React + Framer Motion with smooth animations and clean UI.",
    ss: "/portfolio.png",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    live: "#",
    code: "#",
  },

];

interface ProjectsProps {
  theme: "light" | "dark";
}

export default function Projects({ theme }: ProjectsProps) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: "-20% 0px" });

  return (
    <motion.section
      ref={sectionRef}
      className="projects-container"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      id="projects"
    >
      <motion.div
        className="projects-card"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.18 } },
        }}
      >
        {/* Title Animation */}
        <motion.h2
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false }}
          className="projects-title"
        >
          🚀My <span className="proj">Projects</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="projects-subtitle"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
        >
          A collection of my major works — blending research, AI innovation.
        </motion.p>

        {/* Grid */}
        <div className="projects-grid">
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.9 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.45,
                    ease: "easeOut" as any,
                    delay: idx * 0.1,
                  },
                },
              }}
              whileHover={{ scale: 1.04 }}
            >
              <motion.div
                className="project-image-wrapper"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img src={p.ss} alt={p.title} className="project-image" />
              </motion.div>

              <div className="project-content">
                <h3 className="project-heading">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <motion.a
                    href={p.code}
                    target="_blank"
                    whileHover={{ scale: 1.08 }}
                    className="code-btn"
                  >
                    <Github size={14} /> Code
                  </motion.a>

                  <motion.a
                    href={p.live}
                    target="_blank"
                    whileHover={{ scale: 1.08 }}
                    className="live-btn"
                  >
                    <ExternalLink size={14} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
