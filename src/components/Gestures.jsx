import React from "react";
import { motion, MotionConfig } from "motion/react";
// MotionConfig to apply same animation. just wrap it around the content you want same animation.

function Gestures() {
  return (
    <div
      style={{
        display: "grid",
        placeContent: "center",
        height: "100vh",
        gap: "0.8rem",
        border: "1px solid",
      }}
    >
      <MotionConfig
        transition={{
          duration: 0.5,
          ease: "easeInOut",
        }}
      >
        {/* Button 1 */}
        <motion.button
          className="example-button"
          whileHover={{ scale: 1.05 }}
          initial={{
            scale: 0,
          }}
          whileInView={{ scale: 1.1 }}
          whileTap={{ scale: 0.95, rotate: "1.2deg" }}
        >
          Gesture Button
        </motion.button>

        {/* Button 2 */}
        <motion.button
          className="example-button"
          whileHover={{ scale: 1.15 }}
          initial={{
            scale: 0,
          }}
          whileInView={{ scale: 1.1 }}
          whileTap={{ scale: 0.95, rotate: "-1.2deg" }}
          style={{ backgroundColor: "brown" }}
        >
          Gesture Button 2
        </motion.button>
      </MotionConfig>
    </div>
  );
}

export default Gestures;
