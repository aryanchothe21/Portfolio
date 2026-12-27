import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaWallet, FaWind, FaBrain } from "react-icons/fa";

const projects = [
  {
    title: "Refundify",
    tagline: "Stuck money, tracked, resolved.",
    description:
      "AI-powered platform that helps users track and recover failed UPI transactions. Automates RBI-guideline follow-up emails, parses SMS with multi-layer regex fallback, and uses the Gemini API to guide users through the resolution process.",
    icon: FaWallet,
    accent: "#00bf8f",
    tags: ["Spring Boot", "React", "Vite", "JWT", "Spring Security", "Gemini API"],
    github: "https://github.com/aryanchothe21/refundify-frontend",
    live: "https://refundify-frontend.onrender.com/",
  },
  {
    title: "AeroScan",
    tagline: "AQI prediction & analytics, made visual.",
    description:
      "An air-quality dashboard that predicts AQI and visualizes trends with an animated gauge and glassmorphism dark theme, giving users clear health advisories based on live analytics.",
    icon: FaWind,
    accent: "#1cd8d2",
    tags: ["Python", "Streamlit", "Plotly", "Data Analysis"],
    github: "https://github.com/aryanchothe21/Aeroscan",
    live: "https://aeroscan-a9rwrejj7vatgsmm8fhnf2.streamlit.app/",
  },
  {
    title: "NeuroBreath AI",
    tagline: "Early health monitoring, screened smarter.",
    description:
      "An AI-powered early health screening system focused on proactive monitoring, aiming to flag potential health risks early using intelligent analysis of screening data.",
    icon: FaBrain,
    accent: "#302b63",
    tags: ["AI/ML", "Health Tech", "Python"],
    github: "https://github.com/aryanchothe21/NeuroBreathe-AI",
    live: "https://neurobreath-ai.onrender.com/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen w-full py-24 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
        <div className="absolute bottom-0 right-10 w-[420px] h-[420px] opacity-15 blur-[140px] delay-300 rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
      </div>

      <motion.h2
        className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </motion.h2>

      <p className="text-gray-400 mt-3 mb-14 z-10 text-sm sm:text-base text-center max-w-xl px-6">
        A few things I've built, end to end — from idea to deployment.
      </p>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full px-6 md:px-10">
        {projects.map((project, i) => {
          const Icon = project.icon;
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden hover:-translate-y-2 hover:border-white/20 transition-all duration-300"
              style={{ boxShadow: `0 0 0 rgba(0,0,0,0)` }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 20px 40px -15px ${project.accent}55`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = `0 0 0 rgba(0,0,0,0)`)}
            >
              {/* Header block */}
              <div
                className="relative h-36 flex items-center justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.accent}33, #302b6333)`,
                }}
              >
                <div
                  className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-40"
                  style={{ background: project.accent }}
                />
                <Icon
                  className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300"
                  style={{ color: project.accent }}
                />
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-sm font-medium mb-3" style={{ color: project.accent }}>
                  {project.tagline}
                </p>
                <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 text-white text-sm font-semibold px-4 py-2.5 hover:bg-white/10 transition"
                  >
                    <FaGithub className="text-base" />
                    Source
                  </a>
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg text-black text-sm font-semibold px-4 py-2.5 hover:opacity-90 transition"
                      style={{ backgroundColor: project.accent }}
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      Live Demo
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 text-gray-500 text-sm font-semibold px-4 py-2.5 cursor-not-allowed">
                      In Progress
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}