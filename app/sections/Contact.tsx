"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="relative py-16 md:py-24 px-6 md:px-10 bg-background border-t-2 border-border"
    >
      <div className="max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-foreground" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-foreground">
                Contact
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter">
              HAVE A
              <br />
              PROJECT <span className="text-glitch" data-text="IDEA">IDEA</span>?
            </h2>
            <p className="font-sans text-sm leading-relaxed mt-5 max-w-sm">
              Have a project or question? Send a message. I usually reply within
              a day.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              <a
                href="https://github.com/adiljeddiradja"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 font-sans text-[10px] font-bold uppercase tracking-widest border border-border bg-white hard-shadow-sm hover:-translate-y-0.5 hover:hard-shadow-hover transition-all duration-300"
              >
                <Github size={12} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/adil-jeddi-radja-3a6093298/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 font-sans text-[10px] font-bold uppercase tracking-widest border border-border bg-white hard-shadow-sm hover:-translate-y-0.5 hover:hard-shadow-hover transition-all duration-300"
              >
                <Linkedin size={12} />
                LinkedIn
              </a>
              <a
                href="mailto:adiljeddiradja@gmail.com"
                className="flex items-center gap-1.5 px-3 py-2 font-sans text-[10px] font-bold uppercase tracking-widest border border-border bg-white hard-shadow-sm hover:-translate-y-0.5 hover:hard-shadow-hover transition-all duration-300"
              >
                <Mail size={12} />
                Email
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-7 border-2 border-border bg-white anime-shadow p-5 md:p-8 hover:anime-shadow-hover transition-shadow duration-300"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-[10px] font-bold uppercase tracking-widest mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-background border-2 border-border font-sans text-sm focus:outline-none focus:border-panel-blue transition-colors duration-300"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[10px] font-bold uppercase tracking-widest mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-background border-2 border-border font-sans text-sm focus:outline-none focus:border-panel-blue transition-colors duration-300"
                  />
                </div>
              </div>
              <div>
                <label className="block font-sans text-[10px] font-bold uppercase tracking-widest mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-background border-2 border-border font-sans text-sm focus:outline-none focus:border-panel-blue transition-colors duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 px-5 py-3 bg-foreground text-background font-sans text-[10px] font-bold uppercase tracking-widest border-2 border-border hover:bg-panel-blue hover:text-white hover:border-panel-blue hover:-translate-y-0.5 transition-all duration-300"
              >
                {isSubmitted ? (
                  "Message Sent"
                ) : (
                  <>
                    Send Message
                    <ArrowRight size={12} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
