import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiPostman,
  SiStreamlit,
  SiVite,
  SiCplusplus,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: FaJava, color: "#f89820" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "GitHub", icon: FaGithub, color: "#ffffff" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
  { name: "REST APIs", icon: FaDatabase, color: "#00bf8f" },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchY = useRef(null);

  const [active, setActive] = useState(false);
  const [dir, setDir] = useState(-1);
  const x = useMotionValue(0);

  // Track whether the section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Wheel / touch input controls scroll direction, only while section is active
  useEffect(() => {
    if (!active) return;

    const onWheel = (e) => setDir(e.deltaY > 0 ? -1 : 1);
    const onTouchStart = (e) => (touchY.current = e.touches[0].clientY);
    const onTouchMove = (e) => {
      if (touchY.current == null) return;
      const delta = e.touches[0].clientY - touchY.current;
      setDir(delta > 0 ? 1 : -1);
      touchY.current = e.touches[0].clientY;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [active]);

  // Continuous marquee animation loop with seamless wraparound
  useEffect(() => {
    let id;
    let last = performance.now();
    const SPEED = 80;

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      let next = x.get() + SPEED * dir * dt;
      const loop = trackRef.current?.scrollWidth / 2 || 0;

      if (loop) {
        if (next <= -loop) next += loop;
        else if (next >= 0) next -= loop;
      }
      x.set(next);
      id = requestAnimationFrame(tick);
    };

    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [dir]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen w-full pb-8 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500" />
      </div>

      <motion.h2
        className="text-4xl mt-5 sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Skills
      </motion.h2>

      <p className="text-gray-400 mt-2 mb-12 z-10 text-sm sm:text-base">
        Scroll or swipe to explore the stack
      </p>

      <div className="relative w-full max-w-6xl overflow-hidden z-10">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-black to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-black to-transparent z-20" />

        <motion.div
          ref={trackRef}
          className="flex gap-6 sm:gap-10 w-max"
          style={{ x }}
        >
          {[...skills, ...skills].map((skill, i) => {
            const Icon = skill.icon;
            return (
              <div
                key={i}
                className="flex flex-col items-center justify-center gap-3 min-w-[110px] sm:min-w-[130px] rounded-2xl border border-white/10 bg-white/5 px-4 py-6 backdrop-blur-sm hover:border-[#00bf8f]/50 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
              >
                <Icon className="text-4xl sm:text-5xl" style={{ color: skill.color }} />
                <span className="text-xs sm:text-sm text-gray-300 font-medium text-center">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}