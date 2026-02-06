import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Crown, Sun, Moon, Flower2, Music } from 'lucide-react';

const reasons = [
  { icon: <Heart className="w-6 h-6" />, text: "Your beautiful heart that loves unconditionally" },
  { icon: <Star className="w-6 h-6" />, text: "The way your eyes sparkle when you smile" },
  { icon: <Crown className="w-6 h-6" />, text: "Your strength that inspires me every day" },
  { icon: <Sun className="w-6 h-6" />, text: "How you brighten even my darkest days" },
  { icon: <Moon className="w-6 h-6" />, text: "Your gentle soul that understands me" },
  { icon: <Flower2 className="w-6 h-6" />, text: "The kindness you show to everyone" },
  { icon: <Music className="w-6 h-6" />, text: "Your laughter that makes my heart dance" },
  { icon: <Sparkles className="w-6 h-6" />, text: "Simply because you are YOU" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 }
};

export function ReasonsSection() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-lavender/5 to-transparent" />
      
      <div className="w-full max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Heart className="w-16 h-16 text-lavender fill-lavender glow-lavender" />
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-lavender-gradient mb-4">
            Reasons I Love You
          </h2>
          <p className="font-script text-2xl text-moonlight">
            (There are infinite, but here are a few...)
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, x: 10 }}
              className="romantic-card flex items-center gap-4 group cursor-pointer"
            >
              <motion.div
                className="p-3 rounded-full glass-lavender text-lavender group-hover:text-moonlight group-hover:glow-gold transition-all"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
              >
                {reason.icon}
              </motion.div>
              <p className="font-body text-lg text-foreground/90 group-hover:text-lavender transition-colors">
                {reason.text}
              </p>
              
              {/* Hover heart */}
              <motion.div
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-5 h-5 text-lavender fill-lavender" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block glass-lavender px-8 py-4 rounded-2xl">
            <p className="font-script text-2xl text-lilac">
              And a million more reasons that words can't express... 💜
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
