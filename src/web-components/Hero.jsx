import React from 'react'
import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {
  const text = "Studio Shop Karo".split("");
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05, // delay between words
        delayChildren: 0.3,
      },
    },
  };

  const child = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };    
  return (
    <section className="hero-section">
      <motion.h1
        className="hero-text"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {text.map((word, i) => (
          <motion.span key={i} variants={child} className="hero-word">
            {word===" "?"\u00A0" : word}
          </motion.span>
        ))}
      </motion.h1>
    </section>
  )
}

export default Hero
