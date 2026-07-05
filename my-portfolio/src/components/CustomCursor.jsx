import React, { useEffect, useState } from 'react'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, input, textarea, [role="button"], .cursor-pointer')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <>
      {/* Outer ring */}
      <div
        className="fixed top-0 left-0 rounded-full border-2 border-white pointer-events-none z-[9999] transition-all duration-150 ease-out"
        style={{
          width: isHovering ? '50px' : '32px',
          height: isHovering ? '50px' : '32px',
          transform: `translate(${position.x - (isHovering ? 25 : 16)}px, ${position.y - (isHovering ? 25 : 16)}px) scale(${isClicking ? 0.8 : 1})`,
          opacity: isHovering ? 0.6 : 0.4,
        }}
      />
      {/* Inner dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none z-[9999]"
        style={{
          transform: `translate(${position.x - 4}px, ${position.y - 4}px) scale(${isClicking ? 0.6 : 1})`,
          transition: 'transform 0.05s linear',
        }}
      />
    </>
  )
}

export default CustomCursor