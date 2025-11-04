import React, {useState} from 'react';
import BasicOfMotion from './components/BasicOfMotion';
import Gestures from './components/Gestures';
import AnimationControls from './components/AnimationControls';
import ViewBasedAnimations from './components/ViewBasedAnimations';
import ViewBasedAnimations2 from './components/ViewBasedAnimations2';
import ScrollAnimations from './components/ScrollAnimations';

import MainLoading from './web-components/MainLoading';
import Hero from './web-components/Hero';
import InteractiveSection from "./web-components/InteractiveSection";
import "./App.css";

function App() {
  const [showHero, setShowHero] = useState(false);

  return (
    <>
       {/* <BasicOfMotion />
       <Gestures />
       <AnimationControls /> 
      <ViewBasedAnimations />
      <ViewBasedAnimations2 />
      <ScrollAnimations />  */}

      {/* <MainLoading /> */}
      {!showHero && <MainLoading onFinish={() => setShowHero(true)} />}
      {showHero && (<><Hero /><InteractiveSection /></>)}
    </>
  );
}

export default App;
