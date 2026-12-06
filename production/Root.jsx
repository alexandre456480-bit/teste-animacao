import React from "react";
import {Composition} from "remotion";
import {HybridPilot} from "./HybridPilot.jsx";
import {FPS,WIDTH,HEIGHT,FRAME_COUNT} from "./timeline.mjs";
export function Root(){return <Composition id="HybridPilot" component={HybridPilot} fps={FPS} width={WIDTH} height={HEIGHT} durationInFrames={FRAME_COUNT} defaultProps={{narration:null,captions:[]}}/>;}
