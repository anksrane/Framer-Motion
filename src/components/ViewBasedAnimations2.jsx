import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

function ViewBasedAnimations() {
  const ref= useRef(null);
  const isInView=useInView(ref,{
    once:true
  });

  return (
    <>
    {/* Way 2 */}
      <div style={{ height: "150vh" }}></div>
      <motion.div
      style={{height:'100vh', background:"black"}}
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:1}}
      ></motion.div>
      <div
        ref={ref}
        style={{
          height:"100vh",
          background:isInView?"blue":"red",
          transition: "1s background",
        }}       
      ></div>
    </>
  );
}

export default ViewBasedAnimations;
