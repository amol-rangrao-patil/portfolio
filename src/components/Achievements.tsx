import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { ACHIEVEMENTS } from "../constants";

export function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 md:px-12 lg:px-16 relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="My" 
          highlight="Achievements" 
          subtitle="Certifications, awards, and milestones in my professional journey."
        />

        <div className="relative group">
          <div className="flex overflow-hidden gap-6 sm:gap-10 py-10 mask-fade-edges">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
              className="flex gap-6 sm:gap-10 shrink-0"
            >
              {ACHIEVEMENTS.map((achievement, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="w-[280px] sm:w-[400px] md:w-[500px] aspect-video glass-morphism overflow-hidden relative group/item rounded-[2rem] sm:rounded-[3rem] border border-white/10 shadow-2xl"
                >
                  <img 
                    src={achievement.image} 
                    alt={achievement.title}
                    className="w-full h-full object-contain bg-background/70 p-2 grayscale group-hover/item:grayscale-0 transition-all duration-700 group-hover/item:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover/item:opacity-90 transition-opacity p-6 sm:p-10 flex flex-col justify-end">
                    <p className="text-primary font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2">{achievement.category}</p>
                    <h4 className="text-white font-display font-bold text-lg sm:text-2xl leading-tight">{achievement.title}</h4>
                  </div>
                </motion.div>
              ))}
              {/* Duplicate for seamless loop */}
              {ACHIEVEMENTS.map((achievement, i) => (
                <motion.div 
                  key={`dup-${i}`} 
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="w-[280px] sm:w-[400px] md:w-[500px] aspect-video glass-morphism overflow-hidden relative group/item rounded-[2rem] sm:rounded-[3rem] border border-white/10 shadow-2xl"
                >
                  <img 
                    src={achievement.image} 
                    alt={achievement.title}
                    className="w-full h-full object-contain bg-background/70 p-2 grayscale group-hover/item:grayscale-0 transition-all duration-700 group-hover/item:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover/item:opacity-90 transition-opacity p-6 sm:p-10 flex flex-col justify-end">
                    <p className="text-primary font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2">{achievement.category}</p>
                    <h4 className="text-white font-display font-bold text-lg sm:text-2xl leading-tight">{achievement.title}</h4>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
