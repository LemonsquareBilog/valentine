import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const MoodToggle = ({ onToggle }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleMood = () => {
    setIsDark(!isDark);
    onToggle(!isDark);
  };

  return (
    <button
      onClick={toggleMood}
      className="fixed top-6 right-6 z-50 p-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 shadow-sm hover:scale-105 transition-transform"
      aria-label="Toggle Mood"
    >
      <motion.div
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {isDark ? (
          <Moon className="w-6 h-6 text-lavender" />
        ) : (
          <Sun className="w-6 h-6 text-rose" />
        )}
      </motion.div>
    </button>
  );
};

export default MoodToggle;
