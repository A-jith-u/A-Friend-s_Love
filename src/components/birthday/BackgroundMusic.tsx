import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { VolumeX, Volume2 } from 'lucide-react';

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Background music (place your audio file in public/audio)
  const musicUrl = "/audio/njanum-neeyum.mpeg";

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
        setShowPrompt(false);
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    audio.muted = false;
    audio.volume = 0.3;
    audio.loop = true;

    const tryPlay = () => {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setShowPrompt(false);
          })
          .catch(() => {
            setIsPlaying(false);
            setShowPrompt(true);
          });
      }
    };

    // Try immediately and again once metadata is ready
    tryPlay();
    audio.addEventListener('canplay', tryPlay);

    return () => {
      audio.removeEventListener('canplay', tryPlay);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} src={musicUrl} preload="auto" autoPlay playsInline />

      {/* Autoplay fallback prompt (only if blocked) */}
      {showPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50"
        >
          <button
            onClick={toggleMusic}
            className="glass-rose px-6 py-3 rounded-full flex items-center gap-3 hover:scale-105 transition-transform"
          >
            <Volume2 className="w-5 h-5 text-rose animate-pulse" />
            <span className="text-foreground font-body">Tap to enable sound</span>
          </button>
        </motion.div>
      )}
      
      {/* Music control button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full glass-rose hover:scale-110 transition-all duration-300 group"
        aria-label={isPlaying ? "Mute music" : "Play music"}
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6 text-rose group-hover:text-gold transition-colors" />
        ) : (
          <VolumeX className="w-6 h-6 text-muted-foreground group-hover:text-rose transition-colors" />
        )}
        
        {/* Sound waves animation when playing */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-full">
            <span className="absolute inset-0 rounded-full bg-rose/20 animate-ping" />
          </div>
        )}
      </motion.button>
    </>
  );
}
