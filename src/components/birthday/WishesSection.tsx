import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Sun, Moon, Crown, Gift, Music } from 'lucide-react';

interface Wish {
  id: number;
  text: string;
  icon: React.ReactNode;
  color: string;
}

const wishes: Wish[] = [
  {
    id: 1,
    text: "You are the first thought in my morning and the last prayer in my night. May your birthday be as magical as your soul, Darshana.",
    icon: <Sun className="w-6 h-6" />,
    color: "text-moonlight"
  },
  {
    id: 2,
    text: "In a world full of ordinary, you are my extraordinary. Happy birthday to the one who makes my heart skip a beat every single day.",
    icon: <Star className="w-6 h-6" />,
    color: "text-lilac"
  },
  {
    id: 3,
    text: "You came into my life like a beautiful dream I never want to wake up from. May all your wishes come true today and always.",
    icon: <Sparkles className="w-6 h-6" />,
    color: "text-moonlight"
  },
  {
    id: 4,
    text: "My heart beats your name, my soul breathes your love. Thank you for being the most precious gift life has given me.",
    icon: <Heart className="w-6 h-6" />,
    color: "text-lavender"
  },
  {
    id: 5,
    text: "You are my queen, my everything, my forever. On your special day, I promise to love you more than yesterday but less than tomorrow.",
    icon: <Crown className="w-6 h-6" />,
    color: "text-moonlight"
  },
  {
    id: 6,
    text: "The stars are jealous of your eyes, the moon envies your glow. You are my universe, and loving you is all I know.",
    icon: <Moon className="w-6 h-6" />,
    color: "text-stardust"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export function WishesSection() {
  return (
    <section className="min-h-screen py-20 px-6 md:px-12 lg:px-20 relative overflow-hidden flex flex-col justify-center">
      {/* Background decoration */}
      <div className="absolute inset-0 stars-pattern opacity-20" />
      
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
            <Gift className="w-8 h-8 text-moonlight" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-lavender-gradient">
              Birthday Wishes
            </h2>
            <Gift className="w-8 h-8 text-moonlight" />
          </div>
          <p className="font-body text-xl text-muted-foreground">
            Words from my heart to yours
          </p>
        </motion.div>

        {/* Wishes grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {wishes.map((wish) => (
            <motion.div
              key={wish.id}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="romantic-card relative overflow-hidden group"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon */}
              <div className={`${wish.color} mb-4 relative z-10`}>
                {wish.icon}
              </div>
              
              {/* Wish text */}
              <p className="font-body text-lg text-foreground/90 leading-relaxed relative z-10">
                "{wish.text}"
              </p>
              
              {/* Decorative heart */}
              <div className="absolute -bottom-2 -right-2 text-lavender/10 group-hover:text-lavender/20 transition-colors">
                <Heart className="w-16 h-16 fill-current" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Special message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-block glass-lavender rounded-3xl px-12 py-8 glow-soft">
            <Music className="w-10 h-10 text-moonlight mx-auto mb-4" />
            <p className="font-script text-3xl md:text-4xl text-lavender mb-4">
              Darshana, you are my heartbeat
            </p>
            <p className="font-body text-lg text-foreground/80">
              Without you, my life would be like a night without stars, a song without melody.
              You complete me in ways words can never express.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
