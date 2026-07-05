import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const OverlayMenu = ({ isOpen, navLinks, onNavigate }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed top-0 right-0 h-screen w-full sm:w-[75%] z-50 bg-[#1a1a2e]/98 backdrop-blur-lg flex flex-col items-center justify-center gap-6 md:hidden"
        >
          <ul className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.3 }}
              >
                <button
                  onClick={() => onNavigate(link.id)}
                  className="text-white text-2xl font-semibold hover:text-[#00bf8f] transition-colors"
                >
                  {link.name}
                </button>
              </motion.li>
            ))}
          </ul>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * navLinks.length, duration: 0.3 }}
            onClick={() => onNavigate('contact')}
            className="gradient text-white text-lg font-semibold px-6 py-3 rounded-full shadow-md mt-4"
          >
            Reach Out
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default OverlayMenu