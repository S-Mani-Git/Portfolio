import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import "./Home.css";

const githubLogo = "/github.png";
const linkedinLogo = "/linkedin.png";
const gmailLogo = "/gmail.png";
const instagramLogo = "/insta.png";
const facebookLogo = "/facebook.png";
const leetcodeLogo = "/leetcode.png";
const whatsappLogo = "/whatsapp.png";

interface HeroProps {
  theme: "light" | "dark";
}

export function Home({ theme }: HeroProps) {
  const roles = [
    "AI Enthusiast",
    "Machine Learning Engineer",
    "Deep Learning Expert",
    "Computer Vision Researcher",
    "Developer",
  ];

  const connectLinks = [
    { img: linkedinLogo, link: " " },
    { img: gmailLogo, link: "mailto:test12345@gmail.com" },
    { img: whatsappLogo, link: "https://wa.me/+919876543210" },
    { img: instagramLogo, link: " " },
    { img: facebookLogo, link: " " },
  ];

  const workLinks = [
    { img: githubLogo, link: "" },
    { img: leetcodeLogo, link: " " },
  ];

  // 🔥 TEXTS
  const workText = "VC HOST | TECHNICAL | HIGH COURT MADURAI  ";
  const rolesText =
    "Artificial Intelligence Engineer | Full Stack Developer | Tech Explorer";

  // 🔥 STATES
  const [typedWork, setTypedWork] = useState("");
  const [typedRoles, setTypedRoles] = useState("");

  // 🔥 FIRST LINE
  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setTypedWork(workText.slice(0, i + 1));
      i++;

      if (i === workText.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // 🔥 SECOND LINE
  useEffect(() => {
    let i = 0;

    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        setTypedRoles(rolesText.slice(0, i + 1));
        i++;

        if (i === rolesText.length) clearInterval(interval);
      }, 40);
    }, workText.length * 40 + 300);

    return () => clearTimeout(delay);
  }, []);

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, when: "beforeChildren" },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80 },
    },
  };

  return (
    <section id="home" className="hero">
      <div
        className="hero-bg"
        style={{
          backgroundImage: `url(${theme === "light" ? "w22.jpg" : "b22.jpg"
            })`,
        }}
      />

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ── MOBILE ONLY: circular profile photo ── */}
        <motion.div className="hero-avatar-wrap" variants={itemVariants}>
          <img
            src={theme === "light" ? "/w22.jpg" : "/b22.jpg"}
            alt="SUBRAMANI"
            className="hero-avatar"
          />
        </motion.div>

        <motion.h1 className="hero-name" variants={itemVariants}>
          Hi! I’m <br />
          <span className="gradient-text hero-name-line">SUBRAMANI</span>
          <motion.div className="hero-line" variants={itemVariants} />
        </motion.h1>

        {/* 🔥 FIXED TYPING GROUP */}
        <div className="typing-group">
          <motion.p className="hero-intro typing-effect" variants={itemVariants}>
            {typedWork}
            <span className="animate-pulse">|</span>
          </motion.p>

          <motion.p className="hero-intro typing-effect" variants={itemVariants}>
            {typedRoles}
            <span className="animate-pulse">|</span>
          </motion.p>
        </div>

        <motion.p className="hero-intro" variants={itemVariants}>
          Creating AI-powered solutions. Building modern web experiences.
          Solving real-world problems with technology.
        </motion.p>

        <motion.div className="hero-roles" variants={itemVariants}>
          {roles.map((r, i) => (
            <motion.div key={i} className="role-tag" variants={itemVariants}>
              {r}
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="hero-info" variants={itemVariants}>
          {[
            { label: "📍 Location", value: "Vedasandur, Tamilnadu, India" },
            { label: "💼 Expertise", value: "AI/ML, Problem Solving" },
            { label: "📞 Contact", value: "test12345@gmail.com" },
          ].map((info, i) => (
            <motion.div
              key={i}
              className="info-card"
              whileHover={{ scale: 1.09, y: -3 }}
            >
              <h4>{info.label}</h4>
              <p>{info.value}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="hero-socials" variants={itemVariants}>
          <div className="social-group">
            <h5>Connect with me</h5>
            <div className="social-icons">
              {connectLinks.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.link}
                  target="_blank"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2
                  }}
                  whileHover={{ scale: 1.15 }}
                >
                  <img src={s.img} className="social-icon" alt="" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="social-group">
            <h5>See what I'm doing</h5>
            <div className="social-icons">
              {workLinks.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.link}
                  target="_blank"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2
                  }}
                  whileHover={{ scale: 1.15 }}
                >
                  <img src={s.img} className="social-icon" alt="" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}