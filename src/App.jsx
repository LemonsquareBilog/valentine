import { useState } from "react";
import { motion } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";
import CardSlider from "./components/CardSlider";
import Envelope from "./components/Envelope";
import MoodToggle from "./components/MoodToggle";
import MusicPlayer from "./components/MusicPlayer";
import { cn } from "./lib/utils";

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={cn(
        "min-h-screen transition-colors duration-700 overflow-x-hidden relative selection:bg-rose selection:text-white",
        isDark ? "bg-slate-900 text-lavender" : "bg-ivory text-charcoal"
      )}
    >
      {/* Background Ambience */}
      <div className={cn(
          "fixed inset-0 transition-opacity duration-700 z-0",
          isDark ? "opacity-20 bg-gradient-to-b from-slate-900 to-slate-800" : "opacity-100 bg-gradient-to-b from-blush/20 to-ivory"
      )} />
      
      <FloatingHearts isDark={isDark} />
      <MoodToggle onToggle={setIsDark} />
      <MusicPlayer />

      <main className="relative z-10 container mx-auto px-6 py-12 flex flex-col items-center gap-24">
        
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col items-center justify-center text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className={cn("text-6xl md:text-8xl font-serif mb-6", isDark ? "text-lavender" : "text-rose")}
          >
            Hi, Lia 🌸
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="text-lg md:text-xl font-sans max-w-md mx-auto leading-relaxed opacity-80"
          >
            I made a tiny space on the internet that only makes sense because you exist.
          </motion.p>
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1, y: [0, 10, 0] }}
             transition={{ duration: 2, delay: 3, repeat: Infinity }}
             className="absolute bottom-10"
          >
              <span className="text-sm tracking-widest uppercase opacity-50">Scroll Down</span>
          </motion.div>
        </section>

        {/* Memories Section */}
        <section className="w-full flex flex-col items-center">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-serif mb-12 text-center"
            >
                Things That Remind Me of You
            </motion.h2>
            <CardSlider />
        </section>

        {/* Envelope Section */}
        <section className="w-full flex flex-col items-center">
             <Envelope />
        </section>

        {/* Final Message */}
        <section className="text-center py-10 max-w-2xl mx-auto">
             <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
             >
                <div className="w-16 h-1 bg-rose/30 mx-auto rounded-full mb-8"></div>
             </motion.div>
        </section>

      </main>

      <footer className="w-full py-6 text-center text-xs opacity-30 font-sans">
        Made with ❤️ and code.
      </footer>
    </div>
  );
}

export default App;
