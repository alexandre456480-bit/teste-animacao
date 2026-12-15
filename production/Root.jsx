import React from "react";
import {Composition} from "remotion";
import {HybridPilot} from "./HybridPilot.jsx";
import {FPS,WIDTH,HEIGHT,FRAME_COUNT} from "./timeline.mjs";
import {QrePulo} from "./videos/qre-pulo/QrePulo.jsx";
import {FRAMES as PULO_FRAMES,FPS as PULO_FPS,WIDTH as PULO_WIDTH,HEIGHT as PULO_HEIGHT} from "./videos/qre-pulo/timeline.mjs";
import {QreTunel} from "./videos/qre-tunel/QreTunel.jsx";
import {FRAMES as TUNEL_FRAMES,FPS as TUNEL_FPS,WIDTH as TUNEL_WIDTH,HEIGHT as TUNEL_HEIGHT} from "./videos/qre-tunel/timeline.mjs";
import {QreDespertadores} from "./videos/qre-despertadores/QreDespertadores.jsx";
import {QreChicago} from "./videos/qre-chicago/QreChicago.jsx";
export function Root(){return <>
<Composition id="HybridPilot" component={HybridPilot} fps={FPS} width={WIDTH} height={HEIGHT} durationInFrames={FRAME_COUNT} defaultProps={{narration:null,captions:[]}}/>
<Composition id="QrePulo" component={QrePulo} fps={PULO_FPS} width={PULO_WIDTH} height={PULO_HEIGHT} durationInFrames={PULO_FRAMES}/>
<Composition id="QreTunel" component={QreTunel} fps={TUNEL_FPS} width={TUNEL_WIDTH} height={TUNEL_HEIGHT} durationInFrames={TUNEL_FRAMES}/>
<Composition id="QreDespertadores" component={QreDespertadores} fps={30} width={1080} height={1920} durationInFrames={2663}/>
<Composition id="QreChicago" component={QreChicago} fps={30} width={1080} height={1920} durationInFrames={2788}/>
</>;}
