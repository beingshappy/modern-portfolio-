import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  /* Scroll + Active Section Detection */
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);

      let current = "";
      navItems.forEach(({ id }) => {
        const sec = document.getElementById(id);
        if (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) current = id;
        }
      });
      if (current) setActive(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const sec = document.getElementById(id);
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">

      {/* NAVBAR */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`
          w-full max-w-3xl
          px-6 py-3
          flex items-center justify-between
          rounded-full border backdrop-blur-xl transition-all duration-300
          ${isScrolled ? "bg-white/10 border-white/20 shadow-[0_0_25px_rgba(140,80,255,0.25)]"
          : "bg-white/5 border-white/10"}
        `}
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => scrollTo("home")}
          className="cursor-pointer font-bold text-xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Happy.dev
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-2 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`
                relative px-4 py-2 rounded-full text-sm transition-all 
                ${active === item.id ? "text-white" : "text-gray-300 hover:text-white"}
              `}
            >
              {active === item.id && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/20 shadow-[0_0_10px_rgba(139,92,246,0.4)]"
                />
              )}
              <span className="relative z-10">{item.name}</span>
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 bg-white/10 border border-white/20 rounded-full text-white"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      {/* MOBILE MENU → Now perfectly aligned */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="
              absolute top-[78px]
              w-full max-w-3xl mx-auto
              bg-white/10 backdrop-blur-xl border border-white/20 
              rounded-2xl py-4 px-6 space-y-2
            "
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`
                  w-full text-left px-4 py-3 rounded-xl transition-all
                  ${active === item.id
                    ? "bg-white/20 text-white"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"}
                `}
              >
                {item.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Navbar;