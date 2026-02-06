import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Heart, Sparkles, Camera, Gift, MessageCircleHeart, BookHeart, Star } from 'lucide-react';

interface PageNavigationProps {
  currentPage: number;
  totalPages: number;
  onNavigate: (page: number) => void;
  pageNames: string[];
}

const pageIcons = [
  <Heart className="w-4 h-4" />,
  <Camera className="w-4 h-4" />,
  <MessageCircleHeart className="w-4 h-4" />,
  <BookHeart className="w-4 h-4" />,
  <Gift className="w-4 h-4" />,
  <Star className="w-4 h-4" />,
];

export function PageNavigation({ currentPage, totalPages, onNavigate, pageNames }: PageNavigationProps) {
  return (
    <motion.div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Up arrow */}
      <motion.button
        onClick={() => currentPage > 0 && onNavigate(currentPage - 1)}
        className={`p-2 rounded-full glass-lavender transition-all ${
          currentPage === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-lavender/20'
        }`}
        whileHover={currentPage > 0 ? { scale: 1.1 } : {}}
        whileTap={currentPage > 0 ? { scale: 0.95 } : {}}
        disabled={currentPage === 0}
      >
        <ChevronUp className="w-5 h-5 text-lavender" />
      </motion.button>

      {/* Page indicators */}
      <div className="flex flex-col gap-2 py-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => onNavigate(index)}
            className="relative group"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentPage === index 
                  ? 'bg-lavender glow-lavender scale-125' 
                  : 'bg-lavender/30 hover:bg-lavender/50'
              }`}
              animate={currentPage === index ? { scale: [1.2, 1.4, 1.2] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Tooltip */}
            <AnimatePresence>
              <motion.div
                className="absolute right-8 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-2 px-3 py-1.5 rounded-lg glass-lavender whitespace-nowrap"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <span className="text-lavender">{pageIcons[index]}</span>
                <span className="font-body text-sm text-foreground">{pageNames[index]}</span>
              </motion.div>
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      {/* Down arrow */}
      <motion.button
        onClick={() => currentPage < totalPages - 1 && onNavigate(currentPage + 1)}
        className={`p-2 rounded-full glass-lavender transition-all ${
          currentPage === totalPages - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-lavender/20'
        }`}
        whileHover={currentPage < totalPages - 1 ? { scale: 1.1 } : {}}
        whileTap={currentPage < totalPages - 1 ? { scale: 0.95 } : {}}
        disabled={currentPage === totalPages - 1}
      >
        <ChevronDown className="w-5 h-5 text-lavender" />
      </motion.button>

      {/* Scroll hint */}
      <motion.div
        className="mt-2 text-xs text-muted-foreground text-center"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Sparkles className="w-3 h-3 mx-auto text-moonlight" />
      </motion.div>
    </motion.div>
  );
}
