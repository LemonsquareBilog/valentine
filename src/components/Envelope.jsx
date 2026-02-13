import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, X } from "lucide-react";

const Envelope = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center mt-12 mb-24">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="envelope"
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            className="relative bg-rose text-white p-12 rounded-lg shadow-2xl skew-y-0"
          >
            <Mail size={48} className="mx-auto" />
            <p className="mt-4 font-serif text-lg tracking-wide">Tap to Open</p>
          </motion.button>
        ) : (
          <motion.div
            key="letter"
            initial={{ y: 50, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-lg shadow-xl max-w-lg mx-4 relative border border-rose/10"
          >
            <button
               onClick={() => setIsOpen(false)}
               className="absolute top-4 right-4 text-gray-400 hover:text-rose transition-colors"
            >
                <X size={20} />
            </button>
            <p className="font-serif text-2xl text-rose mb-6 text-center">
              "I didn’t make this to impress you."
            </p>
            <p className="font-sans text-gray-600 leading-relaxed mb-4">
              I made this because sometimes feelings are worth quietly holding, even from a distance. The little things—the way you laugh, the way you speak, the way you simply exist—reach me across the space between us, more than words can ever capture.
            </p>
            <p className="font-sans text-gray-600 leading-relaxed mb-6">
              So here’s a small reminder, in pixels and thought, that even from afar, you are deeply cherished.
            </p>
            <div className="w-full h-px bg-rose/20 my-6"></div>
            <p className="font-serif text-xl text-rose italic text-center mb-4">
              "You don’t have to say anything. I just wanted you to know that somewhere in this world, someone thinks you’re something rare."
            </p>
             <div className="mt-8 text-center text-sm text-rose/60 font-serif">
                With intention, always.<br/>
                ✨ Happy Valentine’s Day. ✨
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Envelope;
