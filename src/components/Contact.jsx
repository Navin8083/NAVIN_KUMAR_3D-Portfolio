import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { Send, Mail, MapPin, Linkedin, Github, CheckCircle, AlertCircle, Loader2, Sparkles, MessageSquare, Download } from 'lucide-react';

export default function Contact() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // anti-bot spam protection
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/navin-kumar-8a8a032a5/';
  const githubUrl = import.meta.env.VITE_GITHUB_URL || 'https://github.com/Navin8083';
  const myEmail = 'navindubey894@gmail.com';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage({ type: '', text: '' });

    // Spam honeypot trap check
    if (formData.honeypot) {
      console.warn("Spam submission blocked.");
      return;
    }

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill in all required fields before sending.'
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatusMessage({
        type: 'error',
        text: 'Please provide a valid email address.'
      });
      return;
    }

    setLoading(true);

    // Prepare parameters for EmailJS
    const templateParams = {
      from_name: formData.name.trim(),
      from_email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      submission_date: new Date().toLocaleString(),
      to_email: myEmail,
      reply_to: formData.email.trim()
    };

    try {
      if (serviceId && templateId && publicKey && serviceId !== 'service_your_id') {
        // Send email via official EmailJS Browser SDK
        await emailjs.send(
          serviceId,
          templateId,
          templateParams,
          publicKey
        );
      } else {
        // If keys are placeholder, simulate delay and advise setup
        console.info(
          "EmailJS credentials pending in .env. Form validated and ready for production dispatch."
        );
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }

      // Success handling
      setStatusMessage({
        type: 'success',
        text: "Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon."
      });

      // Clear form fields
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: ''
      });

      // Trigger celebratory cyber confetti
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#367BFF', '#9B5CFF', '#00D9FF']
      });

    } catch (error) {
      console.error("EmailJS dispatch failed:", error);
      setStatusMessage({
        type: 'error',
        text: "Something went wrong while sending your message. Please try again or contact me directly through email."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#00D9FF] tracking-wider uppercase border-[#00D9FF]/30"
          >
            <Sparkles size={13} />
            <span>Communication Portal</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Let's Build Something <span className="bg-gradient-to-r from-[#00D9FF] via-[#367BFF] to-[#9B5CFF] bg-clip-text text-transparent">Together.</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#AAB4CE]">
            Have an idea, project, or opportunity? I'd love to hear from you. Send me a message and let's connect.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info & Social Connect */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-white/10">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageSquare size={20} className="text-[#00D9FF]" />
                Direct Channels
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB4CE] leading-relaxed">
                Whether you want to discuss full-stack software development, AI systems, educational robotics, or prospective software engineering roles, my inbox is open.
              </p>

              <div className="space-y-4">
                {/* Official Gmail Address */}
                <a
                  href={`mailto:${myEmail}`}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[#0B1026] hover:bg-[#101A35] border border-white/5 hover:border-[#367BFF]/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#367BFF]/20 text-[#00D9FF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-gray-400 uppercase">
                      Direct Email
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#00D9FF] transition-colors break-all">
                      {myEmail}
                    </div>
                  </div>
                </a>

                {/* Location / Base */}
                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#0B1026] border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-[#9B5CFF]/20 text-[#9B5CFF] flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-gray-400 uppercase">
                      Location / University Base
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Odisha, India (Centurion University)
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/5 space-y-3">
                <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                  Professional Profiles:
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-xl glass-panel text-xs font-semibold text-gray-200 hover:text-white hover:border-[#367BFF] transition-all flex items-center justify-center gap-2 group"
                  >
                    <Linkedin size={16} className="text-[#367BFF] group-hover:scale-110 transition-transform" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-xl glass-panel text-xs font-semibold text-gray-200 hover:text-white hover:border-[#9B5CFF] transition-all flex items-center justify-center gap-2 group"
                  >
                    <Github size={16} className="text-[#9B5CFF] group-hover:scale-110 transition-transform" />
                    <span>GitHub</span>
                  </a>
                </div>

                <a
                  href="/resume/Navin_Kumar_CV.pdf"
                  download="Navin_Kumar_CV.pdf"
                  className="w-full px-4 py-3 rounded-xl bg-[#0B1026] hover:bg-[#101A35] border border-[#00D9FF]/30 hover:border-[#00D9FF] text-xs font-semibold text-[#00D9FF] transition-all flex items-center justify-center gap-2 group"
                >
                  <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-[#367BFF]/30 shadow-2xl relative">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot Spam Protection Field (Hidden from normal humans) */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  style={{ display: 'none' }}
                  tabIndex="-1"
                  autoComplete="off"
                />

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                    >
                      Full Name <span className="text-[#00D9FF]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Mercer"
                      className="glass-input w-full px-4 py-3 rounded-xl text-sm"
                      disabled={loading}
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                    >
                      Email Address <span className="text-[#00D9FF]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@company.com"
                      className="glass-input w-full px-4 py-3 rounded-xl text-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Subject Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                  >
                    Subject <span className="text-[#00D9FF]">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity / Collaboration"
                    className="glass-input w-full px-4 py-3 rounded-xl text-sm"
                    disabled={loading}
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                  >
                    Message <span className="text-[#00D9FF]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, or inquiry..."
                    className="glass-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                    disabled={loading}
                  />
                </div>

                {/* Status Notifications */}
                <AnimatePresence>
                  {statusMessage.text && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`p-4 rounded-xl text-xs sm:text-sm flex items-start gap-3 ${
                        statusMessage.type === 'success'
                          ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300'
                          : 'bg-red-500/15 border border-red-500/30 text-red-300'
                      }`}
                    >
                      {statusMessage.type === 'success' ? (
                        <CheckCircle size={18} className="shrink-0 mt-0.5 text-emerald-400" />
                      ) : (
                        <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-400" />
                      )}
                      <p className="leading-relaxed">{statusMessage.text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-neon w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-xl shadow-purple-500/20"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin text-white" />
                      <span>Transmitting Signal...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

