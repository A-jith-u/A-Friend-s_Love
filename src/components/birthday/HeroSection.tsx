import { motion } from 'framer-motion';
import { Heart, Sparkles, ChevronDown, Star, Moon } from 'lucide-react';

interface HeroSectionProps {
  name: string;
  date: string;
}

export function HeroSection({ name, date }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 stars-pattern opacity-30" />
      
      {/* Floating decorations */}
      <motion.div
        className="absolute top-20 left-10 text-lavender"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart className="w-8 h-8 fill-current" />
      </motion.div>
      
      <motion.div
        className="absolute top-32 right-16 text-moonlight"
        animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Star className="w-6 h-6 fill-current" />
      </motion.div>
      
      <motion.div
        className="absolute bottom-40 left-20 text-lilac"
        animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Heart className="w-10 h-10 fill-current" />
      </motion.div>
      
      <motion.div
        className="absolute top-40 left-1/4 text-stardust opacity-60"
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      >
        <Moon className="w-8 h-8 fill-current" />
      </motion.div>
      
      <motion.div
        className="absolute bottom-32 right-24 text-lavender opacity-60"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-script text-2xl md:text-3xl text-moonlight mb-4"
        >
          ✨ Happy Birthday ✨
        </motion.p>
        
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
        >
          <span className="text-lavender-gradient">{name}</span>
        </motion.h1>
        
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mx-auto w-48 h-0.5 bg-gradient-to-r from-transparent via-lavender to-transparent mb-6"
        />
        
        {/* Date */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-body text-xl md:text-2xl text-lilac mb-8"
        >
          {date}
        </motion.p>
        
        {/* Heartfelt message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="glass-lavender rounded-2xl px-8 py-6 max-w-2xl mx-auto mb-12"
        >
          <p className="font-body text-lg md:text-xl text-foreground/90 italic leading-relaxed">
            "To my dearest Darshana, the one who makes my heart dance with joy every moment. 
            You are the poetry my soul has been waiting to write, the melody my heart yearned to sing. 
            Today and forever, I celebrate the miracle that is YOU."
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-lavender">
            <Heart className="w-5 h-5 fill-current heartbeat" />
            <span className="font-script text-lg">I love you endlessly</span>
            <Heart className="w-5 h-5 fill-current heartbeat" />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="scroll-indicator"
        >
          <p className="text-muted-foreground text-sm mb-2">Scroll to explore</p>
          <ChevronDown className="w-6 h-6 text-lavender mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}
