import { motion } from "motion/react";

export default function Mascot({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ y: 0, rotate: 0 }}
      animate={{ 
        y: [0, -15, 0],
        rotate: [0, 5, -5, 0],
        scale: [1, 1.05, 0.95, 1]
      }}
      transition={{ 
        duration: 5, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
    >
      <img 
        src="https://i.imgur.com/Fcg3xlW.png" 
        alt="Mascot" 
        className="w-full h-full object-contain"
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
}
