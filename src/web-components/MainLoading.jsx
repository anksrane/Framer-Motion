import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import "./MainLoading.css";

function MainLoading({ onFinish }) {
  const controls = useAnimation();
  const videoRef = useRef(null);
  const [hasLoopedOnce, setHasLoopedOnce] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    const handleEnded = async () => {
      if (!hasLoopedOnce) {
        setHasLoopedOnce(true);

        // Step 1 → background color transition to purple
        await controls.start({
          backgroundColor: "#8000ff",
          transition: { duration: 1 },
        });

        // Step 2 → fade out the whole loader
        await controls.start({
          opacity: 0,
          transition: { duration: 0.8, ease: "easeInOut" },
        });

        // Step 3 → after fade completes, trigger Hero
        onFinish && onFinish();
      }
      // manually restart loop
      if (document.body.contains(video)) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    };

    if (video) video.addEventListener("ended", handleEnded);
    return () => video && video.removeEventListener("ended", handleEnded);
  }, [controls, hasLoopedOnce, onFinish]);

  return (
    <motion.div
      className="main-loading-outer-container"
      animate={controls}
      initial={{ backgroundColor: "#000", opacity: 1 }}
    >
      <video
        ref={videoRef}
        className="loading-video"
        src="/video/loader-video.mp4"
        autoPlay
        muted
        playsInline
      />
      <h3 className="loading-heading">Loading</h3>
    </motion.div>
  );
}

export default MainLoading;
