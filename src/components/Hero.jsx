import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import GlassCard from "./GlassCard";

/* ----------------------------------------------------
   2D Coding Illustration (Terminal + Laptop + Cup)
---------------------------------------------------- */
const CodingIllustration = () => {
  return (
    <div className="relative w-full flex justify-center items-center">
      
      {/* Background Aura */}
      <div className="absolute -z-10 w-[380px] h-[380px] bg-blue-900/20 blur-3xl rounded-full" />

      {/* MAIN LAPTOP BLOCK */}
      <div className="relative bg-[#12141c] rounded-xl border border-white/10 shadow-2xl">
        
        {/* Terminal Top */}
        <div className="w-full h-6 bg-[#1b1e28] flex items-center gap-2 px-3">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        </div>

        {/* Terminal Body */}
        <div className="p-5 font-mono text-sm text-green-400">
          <p>$ npm start</p>
          <p className="text-gray-300 mt-1">Starting development server...</p>
          <p className="mt-2">
            console.log(
            <span className="text-blue-400">"Hello World!"</span>
            )
          </p>

          {/* Cursor */}
          <div className="w-3 h-1.5 bg-green-400 mt-2 animate-pulse"></div>
        </div>

        {/* Bottom Laptop Panel */}
        <div className="h-24 bg-[#0e1017] rounded-b-xl border-t border-white/10"></div>
      </div>

      {/* CUP */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute right-[-60px] bottom-[20px]"
      >
        <div className="w-14 h-20 bg-orange-600 rounded-b-xl rounded-t-lg relative shadow-xl">
          <div className="absolute top-3 -right-5 w-6 h-10 border-4 border-orange-600 rounded-full" />
        </div>
      </motion.div>

      {/* SIDE DECOR SYMBOLS */}
      <div className="absolute right-[-120px] top-[20px] text-blue-400 opacity-40">
        {"{ }"}
      </div>
      <div className="absolute left-[-60px] bottom-[50px] text-blue-400 opacity-40">
        {"</>"}
      </div>
    </div>
  );
};


/* ----------------------------------------------------
   HERO SECTION
---------------------------------------------------- */
const Hero = () => {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:your@email.com" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT TEXT SIDE */}
          <div className="z-10 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold"
              >
                <span className="text-white">Hi, I'm</span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
                  Frontend Developer
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-gray-300 max-w-2xl"
              >
                Crafting immersive digital experiences with modern technologies.
                Specialized in React, animations, and innovative UI/UX design.
              </motion.p>
            </motion.div>

            {/* SOCIAL BUTTONS */}
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="p-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group"
                >
                  <social.icon className="w-6 h-6 text-gray-300 group-hover:text-purple-400 transition-colors" />
                </motion.a>
              ))}

              <motion.a
                href="#"
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-6 py-3 backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </motion.a>
            </div>

            {/* STATUS CARD */}
            <GlassCard className="p-6 max-w-md" delay={0.8}>
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <div>
                  <p className="text-white font-semibold">Available for freelance</p>
                  <p className="text-gray-400 text-sm">Open to exciting projects</p>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* RIGHT 2D CODING ILLUSTRATION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <CodingIllustration />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-3 bg-white/40 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;