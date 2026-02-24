import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Mail, href: "mailto:your@email.com" },
  ];

  return (
    <footer className="py-10 px-6 border-t border-white/10 bg-transparent">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex gap-5"
        >
          {socialLinks.map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10
              hover:bg-white/10 transition-all group"
            >
              <item.icon className="w-5 h-5 text-gray-300 group-hover:text-purple-400 transition-colors" />
            </motion.a>
          ))}
        </motion.div>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-400 text-sm text-center"
        >
          © {new Date().getFullYear()} — Designed & Built by{" "}
          <span className="text-purple-400 font-medium">Happy</span>
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;