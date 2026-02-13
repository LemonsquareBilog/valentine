import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MEMORIES = [
  {
    id: 1,
    title: "Golden Hour Skies",
    text: "Every sunset and sunrise remind me of your face.",
  },
  {
    id: 2,
    title: "Captured by You",
    text: "I love the way you express yourself and share your posts, especially your archi plates. Keep it up — you’re doing amazing.",
  },
  {
    id: 3,
    title: "Chasing Your Dreams",
    text: "Keep pursuing your dreams and never stop until you reach them. I believe in you and everything you’re working so hard for.",
  },
  {
    id: 4,
    title: "Soft Moments",
    text: "I love the way you smile and laugh",
  },
];

const CardSlider = () => {
  const [index, setIndex] = useState(0);

  const nextCard = () => {
    setIndex((prev) => (prev + 1) % MEMORIES.length);
  };

  const prevCard = () => {
    setIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
  };

  return (
    <div className="relative w-full max-w-md mx-auto h-64 flex items-center justify-center p-4">
      <button
        onClick={prevCard}
        className="absolute left-0 z-10 p-2 text-rose hover:scale-110 transition-transform"
      >
        <ChevronLeft size={32} />
      </button>

      <div className="relative w-full h-full flex items-center justify-center perspective-1000">
        <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, x: 100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl w-64 h-80 flex flex-col items-center justify-center text-center border border-white/50"
        >
            <h3 className="text-xl font-serif text-rose mb-4">{MEMORIES[index].title}</h3>
            <p className="text-gray-600 font-sans leading-relaxed">{MEMORIES[index].text}</p>
        </motion.div>
      </div>

      <button
        onClick={nextCard}
        className="absolute right-0 z-10 p-2 text-rose hover:scale-110 transition-transform"
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
};

export default CardSlider;
