import React from "react";
import { motion, useInView } from "framer-motion";

function ViewBasedAnimations() {
  return (
    <>
    {/* Way 1 */}
      <div style={{ height: "150vh" }}></div>
      <motion.div
      style={{height:'100vh', background:"black"}}
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:1}}
      ></motion.div>
    </>
  );
}

export default ViewBasedAnimations;
