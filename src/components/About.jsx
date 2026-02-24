import { motion } from "framer-motion";
import { Code2, GraduationCap, Sparkles, Layers } from "lucide-react";
import GlassCard from "./GlassCard";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Frontend Focused",
      text: "I craft clean, modern UI with React, Tailwind CSS, and smooth animations.",
    },
    {
      icon: GraduationCap,
      title: "Fresher Developer",
      text: "Currently building strong foundations in frontend engineering & UI design.",
    },
    {
      icon: Layers,
      title: "Tech Explorer",
      text: "Experimenting with 3D experiences, micro-interactions & modern tooling.",
    },
    {
      icon: Sparkles,
      title: "Creative Builder",
      text: "I love designing digital experiences that feel intuitive, smooth & alive.",
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 
            bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A fresher frontend developer passionate about building smooth, modern and impactful web experiences.
          </p>
        </motion.div>

        {/* Main About Card */}
        <GlassCard className="p-10 mb-20" delay={0.2}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white">
              Frontend Developer (Fresher) & UI Enthusiast
            </h3>

            <p className="text-gray-300 leading-relaxed">
              I'm a passionate frontend developer who enjoys turning ideas into clean, dynamic,
              and visually engaging user interfaces. I focus on writing modern, maintainable code
              and designing experiences that feel smooth and intuitive.
            </p>

            <p className="text-gray-300 leading-relaxed">
              My current learning roadmap includes mastering animations, improving UI/UX skills,
              building scalable frontend architecture, and exploring 3D interactions on the web.
            </p>

            {/* Small highlight stats (Fresher Friendly) */}
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">React</div>
                <div className="text-gray-400 text-sm">Primary Skill</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">UI</div>
                <div className="text-gray-400 text-sm">Design Focus</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-pink-400">Learning</div>
                <div className="text-gray-400 text-sm">3D & Motion</div>
              </div>
            </div>
          </motion.div>
        </GlassCard>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((item, index) => (
            <GlassCard
              key={item.title}
              className="p-6 text-center hover:bg-white/10 transition-all"
              delay={0.1 * index}
            >
              <item.icon className="w-8 h-8 mx-auto mb-3 text-purple-400" />
              <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
              <p className="text-gray-400 text-sm">{item.text}</p>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;