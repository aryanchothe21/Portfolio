import { motion } from "framer-motion";
import React from "react";
import profileImage from "../assets/profile.jpg";

export default function About() {
  return (
    <section id="about" className="min-h-screen w-full flex items-center justify-center relative bg-black text-white overflow-hidden">
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
        <div className="absolute bottom-0 right-10 w-[420px] h-[420px] opacity-15 blur-[140px] delay-300 rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 py-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image Section */}
          <div className="relative flex-shrink-0">
            <img 
              src={profileImage} 
              alt="profile" 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-[#00bf8f] shadow-xl shadow-[#00bf8f]/30"
            />
          </div>

          {/* Text Content */}
          <motion.div 
            className="flex-1 flex flex-col justify-center text-center md:text-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <div className="mt-2 text-xl sm:text-3xl font-bold text-white mb-3">
              About Me
            </div>
            
            <p className="mt-4 text-gray-300 leading-relaxed text-base sm:text-lg max-w-2xl md:max-w-3xl">
              Software developer and Computer Science student with hands-on experience in building web applications using Spring
              Boot, REST APIs, MySQL, and React, as well as applied machine learning projects. Proven problem-solver with a track record
              of developing scalable and maintainable software. Eager to leverage full-stack and AI/ML skills in a team dedicated to creating
              innovative products.
            </p>

            {/* Stats/Info Cards */}
            <motion.div 
              className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 max-w-sm mx-auto md:mx-0"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                <p className="text-lg font-bold text-white">Full Stack</p>
                <p className="text-xs text-gray-400">Speciality</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                <p className="text-lg font-bold text-white">Web Apps & ML</p>
                <p className="text-xs text-gray-400">Focus</p>
              </div>
            </motion.div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <a 
                href="#projects" 
                className="inline-flex items-center justify-center rounded-lg bg-white text-black font-semibold px-5 py-3 hover:bg-gray-200 transition"
              >
                View Projects
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white px-5 py-3 hover:bg-white/20 transition"
              >
                Get in touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}