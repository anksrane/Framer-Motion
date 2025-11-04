import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./InteractiveSection.css";

const images = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=800&q=80",
];

function InteractiveSection() {
  const lastChangeRef = useRef(0);
  const sectionRef = useRef(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 25 });
  const springY = useSpring(y, { stiffness: 200, damping: 25 });

  // handle mouse move inside section
  const handleMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    x.set(mouseX);
    y.set(mouseY);

    // randomly change image only when moving (not steady)
    const now = Date.now();
    if (now - lastChangeRef.current > 200) {
      const newImg = Math.floor(Math.random() * images.length);
      if (newImg !== activeImage) setActiveImage(newImg);
      lastChangeRef.current = now;
    }
  };

  // when leaving section
  const handleMouseLeave = () => {
    setIsHovering(false);
    x.set(0);
    y.set(0);
  };

  // when entering section
  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  return (
    <section
      ref={sectionRef}
      className="interactive-section"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <h1 className="background-text">Explore&nbsp;More</h1>

      <motion.div
        className="floating-square"
        style={{
          translateX: springX,
          translateY: springY,
        }}
      >
        <motion.img
          key={activeImage}
          src={images[activeImage]}
          alt="moving"
          className="floating-img"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </section>
  );
}

export default InteractiveSection;
