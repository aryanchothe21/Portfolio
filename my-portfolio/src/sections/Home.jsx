import ParticlesBackground from '../components/ParticlesBackground';
import { motion } from "framer-motion";
import { useMemo } from "react";
import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const socials = [
  {
    Icon: FaTwitter,
    label: "X",
    href: "https://x.com/_aryanchothe"
  },
  {
    Icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aryan-chothe-366b60287"
  },
  {
    Icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/aryanchothe21"
  }
];

export default function Home() {
  const roles = useMemo(() => ["Software Engineer", "Java-Full stack", "AI & ML"], []);

  const [index, setIndex] = React.useState(0);
  const [subIndex, setSubIndex] = React.useState(0);
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(() => {
      if (!deleting && subIndex < current.length) {
        setSubIndex(v => v + 1);
      } else if (!deleting && subIndex === current.length) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && subIndex > 0) {
        setSubIndex(v => v - 1);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex(p => (p + 1) % roles.length);
      }
    }, 40);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, roles]);

  return (
    <section
      id="home"
      className="w-full h-screen relative bg-black overflow-hidden"
    >
      <ParticlesBackground />
      <div className="absolute inset-0">
        <div
          className="absolute top-32 -left-32
          w-[70vw] sm:w-[500vw] md:w-[40vw]
          h-[70vw] sm:h-[50vw] md:h-[40vw]
          max-w-[500px] max-h-[500px]
          rounded-full
          bg-gradient-to-r from-[#302b63] via-[#00ebf8] to-[#1cd8d2]
          opacity-30 sm:opacity-20 md:opacity-10
          blur-[100px] sm:blur-[130px] md:blur-[150px]
          animate-pulse
          "
        />
        <div
          className="absolute bottom-0 right-0
          w-[70vw] sm:w-[500vw] md:w-[40vw]
          h-[70vw] sm:h-[50vw] md:h-[40vw]
          max-w-[500px] max-h-[500px]
          rounded-full
          bg-gradient-to-r from-[#302b63] via-[#00ebf8] to-[#1cd8d2]
          opacity-30 sm:opacity-20 md:opacity-10
          blur-[100px] sm:blur-[130px] md:blur-[150px]
          animate-pulse delay-500
          "
        />
      </div>

      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center h-full text-center w-full max-w-4xl">
          <motion.div
            className="mb-4 text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-wide min-h-[1.6em]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span>
              {roles[index].substring(0, subIndex)}
              <span className="inline-block w-[2px] ml-1 bg-white animate-pulse align-middle" style={{ height: '1em' }}>
              </span>
            </span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] drop-shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Hello, I'm
            <br />
            <span className="text-white font-bold text-5xl sm:text-6xl md:text-7xl">
              Aryan Chothe
            </span>
          </motion.h1>

          <motion.p 
            className="mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            I'm passionate about building robust backend systems and exploring how AI/ML can solve real-world problems. I enjoy breaking down complex problems and constantly look for ways to sharpen my skills.
          </motion.p>

          <motion.div 
            className="mt-10 flex flex-wrap items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <a href="#projects"
              className="px-6 py-3 rounded-full font-medium text-base sm:text-lg text-white bg-gradient-to-r from-[#1c8d2d] via-[#00bf8f] to-[#3b2b63] shadow-lg hover:scale-105 transition-all"
            >
              View My Work
            </a>
            <a href="/aryanresume.pdf" download
              className="px-6 py-3 rounded-full text-base sm:text-lg font-medium text-black bg-white hover:bg-gray-200 shadow-lg hover:scale-105 transition-all"
            >
              Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div 
            className="mt-8 flex items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            {socials.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label={social.label}
              >
                <social.Icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}