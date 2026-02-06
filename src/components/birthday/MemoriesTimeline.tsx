import { motion } from 'framer-motion';
import { Heart, MapPin, Calendar, Sparkles } from 'lucide-react';

interface Memory {
  id: number;
  title: string;
  description: string;
  date: string;
  location?: string;
  emoji: string;
}

const memories: Memory[] = [
  {
    id: 1,
    title: "When We First Met",
    description: "That magical moment when our eyes met and everything changed. Little did I know, my whole life was about to become so much more beautiful.",
    date: "The Beginning",
    location: "Where it all started",
    emoji: "💫"
  },
  {
    id: 2,
    title: "Our First Date",
    description: "Butterflies, nervous laughter, and the start of our beautiful journey together. I knew right then that you were special.",
    date: "A Day to Remember",
    location: "Our favorite place",
    emoji: "🌹"
  },
  {
    id: 3,
    title: "First 'I Love You'",
    description: "Three words that changed everything. In that moment, I knew I found my forever person.",
    date: "When Hearts Spoke",
    emoji: "💕"
  },
  {
    id: 4,
    title: "Our Adventures",
    description: "From spontaneous road trips to cozy movie nights, every moment with you is an adventure I treasure.",
    date: "Everyday Magic",
    location: "Everywhere with you",
    emoji: "✨"
  },
  {
    id: 5,
    title: "Through Thick and Thin",
    description: "You've been my rock, my comfort, my biggest supporter. Thank you for being there through it all.",
    date: "Always Together",
    emoji: "🤝"
  },
  {
    id: 6,
    title: "Today & Forever",
    description: "Today we celebrate you, the love of my life. Here's to many more birthdays together, creating beautiful memories.",
    date: "Happy Birthday!",
    emoji: "🎂"
  },
];

export function MemoriesTimeline() {
  return (
    <section className="py-20 px-4 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-wine/5 to-background pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-gold" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-romantic-gradient">
              Our Story
            </h2>
            <Sparkles className="w-8 h-8 text-gold" />
          </div>
          <p className="font-body text-xl text-muted-foreground">
            A journey of love, one beautiful moment at a time
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose via-gold to-rose" />

          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-16 h-16 rounded-full bg-background border-4 border-rose flex items-center justify-center text-2xl glow-rose"
                >
                  {memory.emoji}
                </motion.div>
              </div>

              {/* Content card */}
              <div className={`w-full md:w-5/12 ml-24 md:ml-0 ${
                index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
              }`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="romantic-card group"
                >
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-rose transition-colors">
                    {memory.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-3 mb-3 text-sm">
                    <span className="flex items-center gap-1 text-gold">
                      <Calendar className="w-4 h-4" />
                      {memory.date}
                    </span>
                    {memory.location && (
                      <span className="flex items-center gap-1 text-blush">
                        <MapPin className="w-4 h-4" />
                        {memory.location}
                      </span>
                    )}
                  </div>
                  
                  <p className="font-body text-foreground/80 leading-relaxed">
                    {memory.description}
                  </p>
                  
                  {/* Heart decoration */}
                  <div className="absolute -bottom-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-8 h-8 text-rose fill-current" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
