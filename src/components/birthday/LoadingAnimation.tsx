import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface LoadingAnimationProps {
  onComplete: () => void;
}

export function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const [phase, setPhase] = useState<'collecting' | 'formed' | 'exploding' | 'complete'>('collecting');
  const totalHearts = 40;

  useEffect(() => {
    // Phase 1: Hearts collect and form big heart (2.5 seconds)
    const collectTimer = setTimeout(() => {
      setPhase('formed');
    }, 2500);

    // Phase 2: Hold the formed heart (1 second)
    const formedTimer = setTimeout(() => {
      setPhase('exploding');
    }, 3500);

    // Phase 3: Explosion (1 second)
    const explodeTimer = setTimeout(() => {
      setPhase('complete');
    }, 4500);

    // Phase 4: Transition to main page
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 5000);

    return () => {
      clearTimeout(collectTimer);
      clearTimeout(formedTimer);
      clearTimeout(explodeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Generate consistent starting positions for hearts
  const smallHearts = useMemo(() => {
    return Array.from({ length: totalHearts }, (_, i) => {
      // Distribute hearts around the edges of the screen
      const angle = (i / totalHearts) * Math.PI * 2;
      const distance = 45 + Math.random() * 15; // Distance from center
      
      return {
        id: i,
        startX: 50 + Math.cos(angle) * distance,
        startY: 50 + Math.sin(angle) * distance,
        explodeAngle: angle + (Math.random() - 0.5) * 0.5,
      };
    });
  }, [totalHearts]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] overflow-hidden bg-gradient-to-br from-pink-50 via-red-50 to-rose-100"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Small hearts collecting and forming */}
        {smallHearts.map((heart) => {
          const centerX = 50;
          const centerY = 50;
          
          // Calculate explosion position
          const explodeDistance = 60;
          const explodeX = centerX + Math.cos(heart.explodeAngle) * explodeDistance;
          const explodeY = centerY + Math.sin(heart.explodeAngle) * explodeDistance;
          
          return (
            <motion.div
              key={heart.id}
              className="absolute"
              initial={{ 
                left: `${heart.startX}%`,
                top: `${heart.startY}%`,
                scale: 0,
                opacity: 0,
              }}
              animate={{
                left: phase === 'collecting' || phase === 'formed' 
                  ? `${centerX}%` 
                  : `${explodeX}%`,
                top: phase === 'collecting' || phase === 'formed'
                  ? `${centerY}%` 
                  : `${explodeY}%`,
                scale: phase === 'exploding' ? 0 : 1,
                opacity: phase === 'exploding' ? 0 : 1,
                rotate: phase === 'exploding' ? 720 : 0,
              }}
              transition={{
                duration: phase === 'collecting' ? 2 : phase === 'exploding' ? 0.8 : 0.3,
                ease: phase === 'collecting' ? 'easeInOut' : phase === 'exploding' ? 'easeIn' : 'easeOut',
              }}
            >
              <Heart 
                className="w-8 h-8 fill-red-500 text-red-500 -translate-x-1/2 -translate-y-1/2" 
                strokeWidth={2.5}
              />
            </motion.div>
          );
        })}

        {/* Big heart appears when formed */}
        {(phase === 'formed' || phase === 'exploding') && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-10"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: phase === 'exploding' ? [1, 1.3, 0] : [0, 1.2, 1],
              opacity: phase === 'exploding' ? [1, 1, 0] : [0, 1, 1],
            }}
            transition={{ 
              duration: phase === 'exploding' ? 0.8 : 0.8,
              ease: phase === 'exploding' ? 'easeIn' : 'easeOut',
            }}
          >
            <div className="relative">
              <Heart 
                className="w-[60vh] h-[60vh] fill-red-500 text-red-600 drop-shadow-2xl" 
                strokeWidth={2}
              />
              
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 -z-10"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.6, 0.9, 0.6],
                }}
                transition={{
                  duration: 1.5,
                  repeat: phase === 'formed' ? Infinity : 0,
                  ease: 'easeInOut',
                }}
              >
                <Heart 
                  className="w-[60vh] h-[60vh] fill-red-400 text-red-500 blur-3xl" 
                  strokeWidth={1.5}
                />
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Loading text */}
        {phase !== 'complete' && (
          <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: phase === 'exploding' ? 0 : 1, 
              y: 0 
            }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="text-3xl font-bold text-red-600 drop-shadow-lg"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {phase === 'collecting' && '💕 Collecting love...'}
              {phase === 'formed' && '❤️ Love is complete!'}
            </motion.p>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
