import { motion, useScroll, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Hobbies", href: "#hobbies" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 20);
    
    const handleScroll = () => {
      updateScrolled();
      
      const sections = ["home", ...NAV_ITEMS.map(item => item.href.replace("#", ""))];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    updateScrolled();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize if screen becomes large
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-6",
        isScrolled ? "py-2 sm:py-3" : "py-4 sm:py-6"
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-primary via-cyan-400 to-amber-400 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
        style={{ scaleX: scrollYProgress }}
      />
      <motion.div
        layout
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between gap-3 px-3 sm:px-6 lg:px-7 py-2.5 sm:py-3 rounded-2xl sm:rounded-[1.75rem] transition-all duration-500",
          isScrolled 
            ? "glass-morphism border border-white/20 shadow-2xl shadow-black/30 backdrop-blur-xl" 
            : "bg-transparent border border-transparent hover:border-white/10 hover:glass-morphism hover:shadow-xl transition-all duration-300"
        )}
      >
        {/* Logo - Circular Image Button */}
        <motion.button
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center gap-3 shrink-0 group focus:outline-none"
          aria-label="Home"
        >
          {/* Animated Background Glow */}
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -inset-1 rounded-full bg-primary/30 blur-lg"
          />

          {/* Circular Image */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-primary/50 group-hover:ring-primary transition-all shadow-lg shadow-primary/30"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/logo2.png`}
              alt="Amol Patil"
              className="w-full h-full object-contain bg-white p-1"
              loading="eager"
              decoding="async"
            />
            
            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Mini data-visualization signature */}
          <div aria-hidden="true" className="hidden sm:flex h-9 w-11 items-end justify-center gap-1 rounded-xl border border-primary/20 bg-primary/5 px-2 py-1.5 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/10 transition-colors">
            {[35, 62, 45, 88].map((height, index) => (
              <motion.span
                key={index}
                className="w-1 rounded-full bg-gradient-to-t from-primary to-cyan-400"
                style={{ height: `${height}%`, transformOrigin: "bottom" }}
                animate={{ scaleY: [0.82, 1, 0.82] }}
                transition={{ duration: 1.6 + index * 0.2, repeat: Infinity, ease: "easeInOut", delay: index * 0.12 }}
              />
            ))}
          </div>

          {/* Text Label */}
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block bg-gradient-to-r from-primary via-cyan-400 to-amber-400 bg-clip-text text-transparent italic font-black text-xs sm:text-sm md:text-base tracking-tight group-hover:from-primary group-hover:via-amber-400 group-hover:to-cyan-400 transition-all duration-300"
          >
          AMOL PATIL
          </motion.span>
        </motion.button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                onClick={(e) => {
                  if (item.href === "#home") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative px-2 xl:px-2.5 py-2 text-xs xl:text-sm font-semibold tracking-wide transition-colors duration-300 group whitespace-nowrap",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                <span className={cn(
                  "relative z-10 transition-all duration-300",
                  isActive && "bg-gradient-to-r from-primary via-cyan-500 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(34,211,238,0.22)]"
                )}>{item.name}</span>
                <motion.span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-1/2 -bottom-0.5 h-[2px] -translate-x-1/2 rounded-full bg-gradient-to-r from-primary via-cyan-400 to-amber-400 transition-[width,opacity] duration-300",
                    isActive
                      ? "w-[calc(100%-12px)] opacity-100 shadow-[0_0_10px_rgba(34,211,238,0.65)]"
                      : "w-0 opacity-0 group-hover:w-[calc(100%-12px)] group-hover:opacity-70"
                  )}
                  animate={isActive ? { scaleX: [0.72, 1], opacity: [0.65, 1] } : { scaleX: 1, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
                {isActive && (
                  <motion.span
                    aria-hidden="true"
                    layoutId="nav-active-dot"
                    className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  />
                )}
              </motion.a>
            );
          })}
          
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-3 sm:gap-4">
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 sm:p-2.5 text-foreground hover:bg-primary/10 hover:text-primary rounded-xl transition-all border border-transparent hover:border-primary/30"
            aria-label="Toggle menu"
          >
            <motion.div
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? <X className="w-6 h-6 sm:w-7 sm:h-7" /> : <Menu className="w-6 h-6 sm:w-7 sm:h-7" />}
            </motion.div>
          </motion.button>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[55] lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200, duration: 0.4 }}
              className="fixed right-3 top-24 bottom-3 w-[min(88vw,22rem)] max-h-[calc(100dvh-7rem)] bg-background/95 border border-white/15 flex flex-col shadow-2xl backdrop-blur-2xl rounded-3xl z-[56] overflow-hidden lg:hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 custom-scrollbar scroll-smooth">
                <div className="flex flex-col gap-3">
                  {NAV_ITEMS.map((item, i) => {
                    const isActive = activeSection === item.href.replace("#", "");
                    return (
                      <motion.a
                        key={item.name}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        href={item.href}
                        onClick={(e) => {
                          setIsOpen(false);
                          if (item.href === "#home") {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }
                        }}
                        whileHover={{ x: 8 }}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          "flex items-center justify-between px-5 py-3.5 text-base sm:text-lg font-bold rounded-2xl transition-all border",
                          isActive 
                            ? "text-primary bg-gradient-to-r from-primary/15 via-cyan-400/10 to-transparent border-primary/30 shadow-lg shadow-primary/10" 
                            : "text-foreground border-transparent hover:text-primary hover:bg-white/5 hover:border-primary/20"
                        )}
                      >
                        <span className="flex items-center gap-4">
                          {item.name}
                        </span>
                        <motion.div
                          animate={{ x: isActive ? 5 : 0, rotate: isActive ? 90 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronRight className={cn(
                            "w-5 h-5 transition-colors", 
                            isActive ? "text-primary" : "text-muted-foreground/50"
                          )} />
                        </motion.div>
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
