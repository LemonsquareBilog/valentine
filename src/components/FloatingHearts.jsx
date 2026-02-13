import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const FloatingHearts = ({ isDark }) => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate random hearts
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // Random horizontal position
      scale: Math.random() * 0.5 + 0.5, // Random size
      duration: Math.random() * 20 + 10, // Random duration
      delay: Math.random() * 10, // Random scale
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className={`absolute bottom-[-50px] ${isDark ? 'text-blush/40' : 'text-rose/20'}`}
          style={{
            left: `${heart.x}%`,
            fontSize: `${heart.scale * 2}rem`,
          }}
          animate={{
            y: -1200, // Move up
            opacity: [0, 1, 0], // Fade in and out
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
