import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/919660030903"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-8 right-8 z-50"
      aria-label="Chat on WhatsApp"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-green-500/40 group-hover:bg-green-500/60 duration-1000" />
      <span className="absolute inset-[-12px] -z-20 rounded-full bg-green-500/20 blur-xl group-hover:bg-green-500/30 transition-colors" />

      <div className="relative rounded-full bg-[#020617] p-4 text-green-500 shadow-2xl shadow-green-500/20 border border-green-500/30 backdrop-blur-sm group-hover:bg-green-500 group-hover:text-white transition-colors duration-300">
        <MessageCircle size={28} />
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
