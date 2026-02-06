import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';

interface FooterProps {
  name?: string;
}

export function Footer({ name = "My Love" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 stars-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-violet/20 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Decorative elements */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <Star className="w-6 h-6 text-moonlight fill-current animate-float" />
            <Heart className="w-8 h-8 text-lavender fill-current animate-float" style={{ animationDelay: '0.5s' }} />
            <Heart className="w-10 h-10 text-lavender fill-current heartbeat" />
            <Heart className="w-8 h-8 text-lavender fill-current animate-float" style={{ animationDelay: '1s' }} />
            <Star className="w-6 h-6 text-moonlight fill-current animate-float" style={{ animationDelay: '1.5s' }} />
          </div>

          {/* Main message */}
          <div className="glass-lavender rounded-3xl px-8 md:px-16 py-10 mb-8">
            <p className="font-script text-4xl md:text-5xl text-lavender mb-6">
              Forever & Always, {name}
            </p>
            <p className="font-body text-xl text-foreground/90 leading-relaxed max-w-2xl mx-auto mb-6">
              You are my soulmate, my best friend, and the love of my life. 
              Every heartbeat is for you, every dream features you, and every tomorrow is brighter because of you.
              I promise to love you more with each passing day.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Sparkles className="w-5 h-5 text-moonlight" />
              <p className="font-display text-2xl text-moonlight">
                Happy Birthday, {name} 💜
              </p>
              <Sparkles className="w-5 h-5 text-moonlight" />
            </div>
          </div>

          {/* Signature */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block"
          >
            <Heart className="w-12 h-12 text-lavender fill-current mx-auto mb-4" />
          </motion.div>
          
          <p className="font-script text-2xl text-lilac mb-2">
            With all my heart and soul,
          </p>
          <p className="font-display text-3xl text-foreground">
            Yours Forever & Always
          </p>

          {/* Copyright */}
          <p className="mt-12 text-sm text-muted-foreground">
            Made with 💜 just for you, {name} • {currentYear}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
