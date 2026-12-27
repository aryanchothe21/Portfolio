import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaRupeeSign,
} from "react-icons/fa";
import { SiFiverr } from "react-icons/si";

// TODO: replace with your real EmailJS credentials (from emailjs.com dashboard)
const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

const services = [
  "Website Development",
  "Application Development",
  "Collaboration",
];

const budgets = [
  "Not sure yet",
  "Under ₹10,000",
  "₹10,000 – ₹50,000",
  "₹50,000+",
  "Not applicable",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: services[0],
    budget: budgets[0],
    idea: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.error("EmailJS environment variables are missing.");
    setStatus("error");
    return;
  }

  setStatus("sending");

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name: form.name,
        from_email: form.email,
        service: form.service,
        budget: form.budget,
        message: form.idea,
      },
      PUBLIC_KEY
    );

    setStatus("success");

    setForm({
      name: "",
      email: "",
      service: services[0],
      budget: budgets[0],
      idea: "",
    });
  } catch (error) {
    console.error("EmailJS error:", error);
    setStatus("error");
  }
};


  const inputClasses =
    "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-[#00bf8f]/60 focus:ring-2 focus:ring-[#00bf8f]/20 transition";

  return (
    <section
      id="contact"
      className="min-h-screen w-full py-24 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[380px] h-[380px] opacity-20 blur-[130px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[360px] h-[360px] opacity-15 blur-[120px] delay-300 rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
      </div>

      {/* Availability badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="z-10 inline-flex items-center gap-2 rounded-full border border-[#00bf8f]/30 bg-[#00bf8f]/10 px-4 py-1.5 mb-6"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00bf8f] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00bf8f]" />
        </span>
        <span className="text-xs font-medium text-[#00bf8f]">Available for freelance work</span>
      </motion.div>

      <motion.h2
        className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Let's Connect
      </motion.h2>

      <p className="text-gray-400 mt-3 mb-14 z-10 text-sm sm:text-base text-center max-w-xl px-6">
        Have a role, project, or idea in mind? Tell me about it.
      </p>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl w-full px-6 md:px-10">
        {/* Left info panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.3 }}
          className="lg:col-span-2 flex flex-col gap-5"
        >
          {/* Rate range card */}
          <div className="rounded-2xl border border-[#00bf8f]/30 bg-gradient-to-br from-[#00bf8f]/10 to-transparent backdrop-blur-sm p-6">
            <div className="flex items-center gap-2 mb-1">
              <FaRupeeSign className="text-[#00bf8f] text-sm" />
              <p className="text-xs text-gray-400">Project Rate</p>
            </div>
            {/* TODO: update with your real rate range */}
            <p className="text-xl font-bold text-white">₹5,00 – ₹40,000</p>
            <p className="text-xs text-gray-500 mt-1">Per project, based on scope & timeline</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex items-center gap-4 hover:border-[#00bf8f]/40 transition">
            <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-[#00bf8f]/15 flex items-center justify-center">
              <FaEnvelope className="text-[#00bf8f] text-lg" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Email</p>
              {/* TODO: replace with your real email */}
              <p className="text-sm font-semibold text-white">aryanchothe319@gmail.com</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex items-center gap-4 hover:border-[#1cd8d2]/40 transition">
            <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-[#1cd8d2]/15 flex items-center justify-center">
              <FaPhoneAlt className="text-[#1cd8d2] text-lg" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Phone</p>
              {/* TODO: replace with your real phone number */}
              <p className="text-sm font-semibold text-white">+91 9405064412</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex items-center gap-4 hover:border-white/30 transition">
            <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
              <FaMapMarkerAlt className="text-gray-300 text-lg" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="text-sm font-semibold text-white">Islampur, Maharashtra, India</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <a
              href="https://github.com/aryanchothe21"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 flex flex-col items-center gap-2 hover:border-white/30 hover:-translate-y-1 transition-all"
            >
              <FaGithub className="text-xl sm:text-2xl" />
              <span className="text-[11px] sm:text-xs text-gray-400">GitHub</span>
            </a>
            {/* TODO: replace with your real LinkedIn URL */}
            <a
              href="https://linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 flex flex-col items-center gap-2 hover:border-[#00bf8f]/40 hover:-translate-y-1 transition-all"
            >
              <FaLinkedin className="text-xl sm:text-2xl text-[#00bf8f]" />
              <span className="text-[11px] sm:text-xs text-gray-400">LinkedIn</span>
            </a>
            {/* TODO: replace with your real Fiverr profile URL */}
            <a
              href="https://www.fiverr.com/aryanxtech/buying?source=avatar_menu_profile"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 flex flex-col items-center gap-2 hover:border-[#1dbf73]/50 hover:-translate-y-1 transition-all"
            >
              <SiFiverr className="text-xl sm:text-2xl text-[#1dbf73]" />
              <span className="text-[11px] sm:text-xs text-gray-400">Fiverr</span>
            </a>
          </div>
        </motion.div>

        

        {/* Right form panel */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.3 }}
          className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 sm:p-8 flex flex-col gap-4"
        > 
        
        
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 mb-1.5 block">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className={inputClasses}
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1.5 block">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className={inputClasses}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 mb-1.5 block">Service Needed</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className={inputClasses}
              >
                {services.map((s) => (
                  <option key={s} value={s} className="bg-black">
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1.5 block">Budget</label>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className={inputClasses}
              >
                {budgets.map((b) => (
                  <option key={b} value={b} className="bg-black">
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1.5 block">Your Idea</label>
            <textarea
              name="idea"
              value={form.idea}
              onChange={handleChange}
              placeholder="Tell me a bit about the role, project, or idea..."
              rows={5}
              required
              className={`${inputClasses} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] text-black font-semibold px-6 py-3 hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaPaperPlane className="text-sm" />
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="text-sm text-[#00bf8f] text-center">
              Message sent! I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400 text-center">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}