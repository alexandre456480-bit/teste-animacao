import React from "react";
import {Composition} from "remotion";
import {HybridPilot} from "./HybridPilot.jsx";
import {FPS,WIDTH,HEIGHT,FRAME_COUNT} from "./timeline.mjs";
import {QrePulo} from "./videos/qre-pulo/QrePulo.jsx";
import {FRAMES as PULO_FRAMES,FPS as PULO_FPS,WIDTH as PULO_WIDTH,HEIGHT as PULO_HEIGHT} from "./videos/qre-pulo/timeline.mjs";
export function Root(){return <>
<Composition id="HybridPilot" component={HybridPilot} fps={FPS} width={WIDTH} height={HEIGHT} durationInFrames={FRAME_COUNT} defaultProps={{narration:null,captions:[]}}/>
<Composition id="QrePulo" component={QrePulo} fps={PULO_FPS} width={PULO_WIDTH} height={PULO_HEIGHT} durationInFrames={PULO_FRAMES}/>
</>;}
