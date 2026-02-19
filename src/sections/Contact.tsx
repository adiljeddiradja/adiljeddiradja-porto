import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, MapPin, Loader2, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-element',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/adiljeddiradja', label: 'GitHub', color: '#6E00FF' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/adil-jeddi-radja-3a6093298/', label: 'LinkedIn', color: '#06B6D4' },
    { icon: Mail, href: 'mailto:adiljeddiradja@gmail.com', label: 'Email', color: '#EC4899' },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#0F1219] overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6E00FF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#EC4899]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            className="contact-element text-[#6E00FF] font-semibold tracking-wider text-sm uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Get In Touch
          </motion.span>
          
          <motion.h2
            className="contact-element mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            FIND ME{' '}
            <span className="text-gradient">ON</span>
          </motion.h2>
          
          <motion.p
            className="contact-element mt-4 text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Feel free to <span className="text-white font-semibold">connect</span> with me
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Info & Socials */}
          <div>
            {/* Location */}
            <motion.div
              className="contact-element flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="w-12 h-12 rounded-full glass-effect flex items-center justify-center">
                <MapPin size={24} className="text-[#6E00FF]" />
              </div>
              <div>
                <span className="block text-gray-400 text-sm">Location</span>
                <span className="text-white font-semibold">Indonesia 🇮🇩</span>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="contact-element flex flex-wrap gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-6 py-4 glass-effect rounded-xl hover:bg-white/10 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ 
                    boxShadow: `0 0 0 0 ${social.color}40`,
                  }}
                >
                  <social.icon size={24} style={{ color: social.color }} />
                  <span className="text-white font-medium">{social.label}</span>
                </motion.a>
              ))}
            </motion.div>

            {/* Quote */}
            <motion.div
              className="contact-element p-6 glass-effect rounded-xl border-l-4 border-[#6E00FF]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="text-gray-300 italic">
                "Transforming ideas into high-performance code. Passionate about Clean Architecture & System Design."
              </p>
              <span className="block mt-4 text-[#6E00FF] font-semibold">— Adil Jeddi Radja</span>
            </motion.div>
          </div>

          {/* Right Column - Contact Form */}
          <motion.div
            className="contact-element relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Glass Form Container */}
            <div className="relative p-8 glass-effect rounded-2xl overflow-hidden">
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#6E00FF] via-[#EC4899] to-[#06B6D4] opacity-20" 
                style={{ 
                  backgroundSize: '200% 200%',
                  animation: 'gradient-shift 4s ease infinite'
                }} 
              />
              
              <div className="relative">
                <h3 className="text-2xl font-bold text-white mb-6">Send Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div className="relative">
                    <motion.label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        focusedField === 'name' || formData.name
                          ? '-top-2 text-xs text-[#6E00FF] bg-[#0F1219] px-2'
                          : 'top-4 text-gray-400'
                      }`}
                    >
                      Your Name
                    </motion.label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#6E00FF] focus:ring-1 focus:ring-[#6E00FF] transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <motion.label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        focusedField === 'email' || formData.email
                          ? '-top-2 text-xs text-[#6E00FF] bg-[#0F1219] px-2'
                          : 'top-4 text-gray-400'
                      }`}
                    >
                      Your Email
                    </motion.label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#6E00FF] focus:ring-1 focus:ring-[#6E00FF] transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Message Field */}
                  <div className="relative">
                    <motion.label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        focusedField === 'message' || formData.message
                          ? '-top-2 text-xs text-[#6E00FF] bg-[#0F1219] px-2'
                          : 'top-4 text-gray-400'
                      }`}
                    >
                      Your Message
                    </motion.label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      rows={4}
                      className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#6E00FF] focus:ring-1 focus:ring-[#6E00FF] transition-all duration-300 resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className={`w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
                      isSubmitted
                        ? 'bg-green-500'
                        : 'bg-gradient-to-r from-[#6E00FF] to-[#EC4899] hover:shadow-lg hover:shadow-[#6E00FF]/30'
                    }`}
                    whileHover={{ scale: isSubmitting || isSubmitted ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting || isSubmitted ? 1 : 0.98 }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : isSubmitted ? (
                      <>
                        <CheckCircle size={20} />
                        <span>Message Sent!</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
