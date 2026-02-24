import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  CheckCircle,
  PhoneCall,
  Clock,
} from "lucide-react";
import GlassCard from "./GlassCard";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "YOUR_SERVICE_ID",        // ⭐ Replace
        "YOUR_TEMPLATE_ID",       // ⭐ Replace
        {
          user_name: formData.name,
          user_email: formData.email,
          message: formData.message,
        },
        "YOUR_PUBLIC_KEY"         // ⭐ Replace
      )
      .then(
        () => {
          setIsSubmitted(true);
          setFormData({ name: "", email: "", message: "" });

          setTimeout(() => {
            setIsSubmitted(false);
          }, 3000);
        },
        (error) => {
          console.error("Email Error:", error);
          alert("Something went wrong. Try again!");
        }
      );
  };

  const contactInfo = [
    { icon: PhoneCall, title: "Phone", value: "+91 9876543210" },
    { icon: Mail, title: "Email", value: "your@email.com" },
    { icon: Clock, title: "Working Hours", value: "10 AM - 6 PM IST" },
  ];

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Let’s Connect
              </span>
            </h2>
            <p className="text-gray-400 text-lg mt-4 max-w-md">
              If you have an idea, a project, or just want to say hi —  
              I’d love to hear from you.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {contactInfo.map((info, i) => (
              <GlassCard key={i} className="p-6 hover:bg-white/10 transition-all">
                <info.icon className="w-7 h-7 mb-3 text-purple-400" />
                <h4 className="text-white font-semibold text-lg">{info.title}</h4>
                <p className="text-gray-300 text-sm mt-1">{info.value}</p>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <GlassCard className="relative p-10 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-center py-12 space-y-4"
              >
                <CheckCircle className="w-20 h-20 mx-auto text-green-400" />
                <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                <p className="text-gray-300">
                  Thanks for reaching out. I’ll reply soon!
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-gray-300 font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-400" /> Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                    placeholder="Your name"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-purple-400" /> Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 font-medium flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-purple-400" /> Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl 
                  text-white font-semibold flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" /> Send Message
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  );
};

export default Contact;