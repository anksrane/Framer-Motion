import React, { useState } from 'react';
import {motion, AnimatePresence} from "framer-motion";

function BasicOfMotion() {
    const [isVisible,setIsvisible]=useState(false);
  return (
    <div style={{
        display:"grid",
        placeContent:"center",
        height:"100vh",
        gap:"0.8rem",
    }}>
        <motion.button className='example-button'
            onClick={
                ()=> setIsvisible(!isVisible)
            }
            layout
        >Show/Hide</motion.button>
        <AnimatePresence mode='popLayout'>
        {isVisible &&(
            <motion.div
                initial={{
                    rotate:"0deg",
                    scale: 0,
                    y:0,
                    x:0
                }}
                animate={{
                    rotate:"180deg",
                    scale:1,
                    y:[0,150,-150,-150,0],
                    x:400
                }}
                exit={{
                    rotate:"0deg",
                    scale:0,
                    y:0,
                    x:0
                }}
                transition={{
                    duration:1,
                    ease:'backInOut',
                    times:[0, 0.25, 0.50, 0.85,1] //this property is connected to animate.y property
                }}
                style={{
                    width:150,
                    height:150,
                    background:"red"
                }}
            ></motion.div>
        )}
        </AnimatePresence>
    </div>
  )
}

export default BasicOfMotion
