import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const coursework = [
  "Machine Learning",
  "Data Structures & Algorithms (DSA)",
  "Operating System",
  "Computer Networks",
  "Database Management Systems (DBMS)",
];

export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen w-full py-24 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[380px] h-[380px] opacity-15 blur-[130px] delay-300 rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
      </div>

      <motion.h2
        className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Education
      </motion.h2>

      <div className="relative z-10 mt-14 w-full max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:border-[#00bf8f]/40 transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-[#302b63] via-[#00bf8f] to-[#1cd8d2] flex items-center justify-center">
              <FaGraduationCap className="text-2xl text-black" />
            </div>

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Rajaram Bapu Institute of Technology
                </h3>
                <span className="text-sm text-gray-400 font-medium whitespace-nowrap">
                  2023 – 2027
                </span>
              </div>
              <p className="text-gray-400 text-sm mt-1">Ishwarpur</p>

              <p className="mt-3 text-[#00bf8f] font-semibold">
                B.E. Computer Science and Engineering
              </p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                <span className="text-xs text-gray-400">CGPA</span>
                <span className="text-sm font-bold text-white">7.46</span>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:border-[#00bf8f]/40 transition"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}