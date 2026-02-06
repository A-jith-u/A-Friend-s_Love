import { motion } from 'framer-motion';
import { Heart, PenLine, Sparkles, Star } from 'lucide-react';

export function LoveLetterSection() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 stars-pattern opacity-15" />
      
      <div className="w-full max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <PenLine className="w-8 h-8 text-moonlight" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-lavender-gradient">
              A Letter For You
            </h2>
            <PenLine className="w-8 h-8 text-moonlight" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotateX: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Letter paper effect */}
          <div className="romantic-card p-8 md:p-12 relative overflow-hidden">
            {/* Decorative corner elements */}
            <div className="absolute top-4 left-4 text-moonlight/40">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute top-4 right-4 text-moonlight/40">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute bottom-4 left-4 text-lavender/40">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute bottom-4 right-4 text-lavender/40">
              <Heart className="w-6 h-6 fill-current" />
            </div>

            {/* Letter content */}
            <div className="font-body text-lg md:text-xl text-foreground/90 leading-relaxed space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="font-script text-2xl text-lavender"
              >
                My Dearest Darshana,
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                As I sit down to write this letter, my heart overflows with emotions that words could never fully capture. 
                On this special day, your birthday, I want you to know just how much you mean to me.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                You came into my life like a gentle breeze on a summer day, refreshing and beautiful. 
                Every moment spent with you feels like a dream I never want to wake up from. 
                Your laughter is my favorite melody, your smile my brightest sunrise.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                You've taught me what it truly means to love and be loved. 
                In your eyes, I see my future, my dreams, and my forever. 
                You make me want to be a better person every single day.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                On your birthday, I promise to cherish you, protect you, and love you with every fiber of my being. 
                May this year bring you all the happiness your heart can hold, 
                and may I be the reason behind your smiles.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="pt-6 text-right"
              >
                <p className="font-script text-2xl text-lavender mb-2">Forever Yours,</p>
                <p className="font-script text-3xl text-moonlight">With All My Love 💜</p>
              </motion.div>
            </div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 shimmer opacity-30 pointer-events-none" />
          </div>

          {/* Seal decoration */}
          <motion.div
            className="absolute -bottom-6 left-1/2 -translate-x-1/2"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="w-16 h-16 rounded-full bg-violet flex items-center justify-center glow-lavender">
              <Heart className="w-8 h-8 text-moonlight fill-moonlight" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
