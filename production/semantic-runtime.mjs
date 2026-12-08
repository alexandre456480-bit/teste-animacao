import {useCurrentFrame,useVideoConfig} from "remotion";
import {compilePlan,revealAmount} from "../library/visual-intelligence/semantic-timeline.mjs";
// Compile once at module scope; keep composition timing as the single clock.
export {compilePlan,revealAmount};
export function useSemanticFrame(compiled,plan){
 const frame=useCurrentFrame(),config=useVideoConfig();
 if(config.fps!==plan.fps||config.durationInFrames!==plan.frames)throw Error("Semantic plan and Remotion timing disagree");
 return compiled.frameAt(frame);
}
