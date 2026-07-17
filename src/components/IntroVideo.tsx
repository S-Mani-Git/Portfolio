import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Brain, Zap } from "lucide-react";
import "./IntroVideo.css";

export default function IntroVideo({ onFinish }: { onFinish?: () => void }) {
  const [hide, setHide] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    let current = 0;

    const interval = setInterval(() => {
      current += 1;
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
      }
    }, 30);

    const timer = setTimeout(() => {
      setHide(true);
      document.body.style.overflow = "auto";
      onFinish?.();
    }, 4200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  // ICON logic
  const icon =
    progress < 34 ? <Cpu size={28} /> :
      progress < 67 ? <Brain size={28} /> :
        <Zap size={28} />;

  // TEXT logic
  const text =
    progress < 34
      ? "Initializing neural systems..."
      : progress < 67
        ? "Training intelligent models..."
        : "Deploying smart solutions...";

  return (
    !hide && (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 3.8, duration: 0.8 }}
        className="intro-video-wrapper"
      >

        {/* Background video */}
        <video autoPlay muted playsInline className="intro-video">
          <source src="/intro.mp4" type="video/mp4" />
        </video>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="intro-title"
        >
          BOOTING UP MY REALITY....
        </motion.h1>

        {/* Progress Section */}
        <div className="intro-progress">

          <div className="progress-track">
            <motion.div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Dynamic Icon */}
          <motion.div
            key={progress < 34 ? "cpu" : progress < 67 ? "brain" : "zap"}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="progress-icon"
          >
            {icon}
          </motion.div>

          {/* Loading Text */}
          <span className="progress-text">{text}</span>

        </div>
      </motion.div>
    )
  );
}