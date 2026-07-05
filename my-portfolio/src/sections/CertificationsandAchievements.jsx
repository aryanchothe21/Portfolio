import React from "react";
import { motion } from "framer-motion";
import { FaDatabase, FaGraduationCap, FaCode } from "react-icons/fa";

const items = [
  {
    icon: FaDatabase,
    accent: "#00bf8f",
    title: "5★ Gold Badge in SQL",
    org: "HackerRank",
    description:
      "Demonstrated advanced proficiency in complex relational database queries, joins, and data manipulation.",
  },
  {
    icon: FaGraduationCap,
    accent: "#1cd8d2",
    title: "Machine Learning Certification",
    org: "NPTEL",
    description:
      "Completed the certification course in Machine Learning, passing the final examination with a high-performance score.",
  },
  {
    icon: FaCode,
    accent: "#302b63",
    title: "150+ Problems Solved",
    org: "GeeksforGeeks & HackerEarth",
    description:
      "Solved 150+ coding problems combined across both platforms, strengthening core skills in Data Structures and Algorithms.",
  },
];

export default function CertificationsandAchievements() {
  return (
    <section
      id="certifications"
      className="min-h-screen w-full py-24 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[380px] h-[380px] opacity-20 blur-[130px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
        <div className="absolute bottom-10 right-0 w-[360px] h-[360px] opacity-15 blur-[120px] delay-300 rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
      </div>

      <motion.h2
        className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] z-10 text-center px-6"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Certifications & Achievements
      </motion.h2>

      <p className="text-gray-400 mt-3 mb-14 z-10 text-sm sm:text-base text-center max-w-xl px-6">
        Credentials and milestones from continuous learning.
      </p>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-6 md:px-10">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              viewport={{ once: true, amount: 0.3 }}
              className="group relative flex flex-col items-center text-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:-translate-y-2 hover:border-white/20 transition-all duration-300"
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 20px 40px -15px ${item.accent}55`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = `0 0 0 rgba(0,0,0,0)`)}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                style={{ background: `${item.accent}22` }}
              >
                <Icon className="text-2xl" style={{ color: item.accent }} />
              </div>

              <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
              <p className="text-sm font-semibold mb-3" style={{ color: item.accent }}>
                {item.org}
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}