import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Star, Sparkles, Lock, Unlock, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GiftItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  revealed: boolean;
}

export function GiftsSection() {
  const [gifts, setGifts] = useState<GiftItem[]>([
    {
      id: 1,
      title: "A Promise",
      description: "I promise to always make you laugh, hold you when you cry, and love you unconditionally forever.",
      icon: <Heart className="w-8 h-8" />,
      revealed: false
    },
    {
      id: 2,
      title: "Movie Time",
      description: "A cozy movie time together with your favorite film, snacks, and all the comfy vibes.",
      icon: <Star className="w-8 h-8" />,
      revealed: false
    },
    {
      id: 3,
      title: "Adventure Awaits",
      description: "A surprise trip to somewhere you've always wanted to go. Pack your bags, love!",
      icon: <Sparkles className="w-8 h-8" />,
      revealed: false
    },
  ]);

  const revealGift = (id: number) => {
    setGifts(prev => prev.map(gift => 
      gift.id === id ? { ...gift, revealed: true } : gift
    ));
    
    // Trigger confetti with lavender colors
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#a78bfa', '#c4b5fd', '#e9d5ff', '#f5d0fe', '#fef08a']
    });
  };

  const allRevealed = gifts.every(g => g.revealed);

  return (
    <section className="min-h-screen py-20 px-6 md:px-12 lg:px-20 relative overflow-hidden flex flex-col justify-center">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-lavender/5 to-background pointer-events-none" />
      
      <div className="w-full max-w-[1400px] mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gift className="w-8 h-8 text-moonlight animate-float" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-lavender-gradient">
              Birthday Surprises
            </h2>
            <Gift className="w-8 h-8 text-moonlight animate-float" style={{ animationDelay: '1s' }} />
          </div>
          <p className="font-body text-xl text-muted-foreground">
            Click each gift to unwrap your surprises
          </p>
        </motion.div>

        {/* Gifts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {gifts.map((gift, index) => (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={
                gifts.length === 3
                  ? index === 0
                    ? "md:col-span-2 md:justify-self-center md:w-2/3"
                    : "md:col-span-1"
                  : ""
              }
            >
              <AnimatePresence mode="wait">
                {!gift.revealed ? (
                  <motion.button
                    key="wrapped"
                    initial={{ rotateY: 0 }}
                    exit={{ rotateY: 90, opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => revealGift(gift.id)}
                    className="w-full romantic-card text-center cursor-pointer group min-h-[200px] flex flex-col items-center justify-center relative overflow-hidden"
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 shimmer" />
                    
                    <div className="relative z-10">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-lavender to-moonlight flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                        <Gift className="w-10 h-10 text-background" />
                      </div>
                      <p className="font-display text-xl text-foreground mb-2">
                        Mystery Gift #{gift.id}
                      </p>
                      <p className="font-body text-muted-foreground flex items-center justify-center gap-2">
                        <Lock className="w-4 h-4" />
                        Click to unwrap
                      </p>
                    </div>
                  </motion.button>
                ) : (
                  <motion.div
                    key="revealed"
                    initial={{ rotateY: -90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    className="romantic-card text-center min-h-[200px] flex flex-col items-center justify-center glow-lavender"
                  >
                    <div className="text-lavender mb-4">
                      {gift.icon}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-moonlight mb-3">
                      {gift.title}
                    </h3>
                    <p className="font-body text-foreground/90 leading-relaxed">
                      {gift.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-lavender">
                      <Unlock className="w-4 h-4" />
                      <span className="font-script">Revealed!</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* All revealed message */}
        <AnimatePresence>
          {allRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 text-center"
            >
              <div className="inline-block glass-lavender rounded-3xl px-12 py-8 glow-soft">
                <PartyPopper className="w-12 h-12 text-moonlight mx-auto mb-4" />
                <p className="font-script text-3xl text-lavender mb-2">
                  All surprises revealed!
                </p>
                <p className="font-body text-lg text-foreground/80">
                  But the best gift is having you in my life 💜
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
