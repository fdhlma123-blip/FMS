import React from "react";
import {AbsoluteFill, useCurrentFrame, interpolate} from "remotion";
import {theme} from "../theme";

export const Backdrop: React.FC<{accent: string}> = ({accent}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 1800], [0, 90], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at ${65 + Math.sin(frame / 55) * 8}% ${28 + Math.cos(frame / 70) * 7}%, ${accent}30 0%, transparent 36%), linear-gradient(145deg, ${theme.colors.background}, #10172A 65%, #080B18)`}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position:"absolute", opacity:0.55}}>
        <defs><pattern id="fms-grid" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M 72 0 L 0 0 0 72" fill="none" stroke={theme.colors.grid} strokeWidth="1"/></pattern></defs>
        <rect width="1080" height="1920" fill="url(#fms-grid)" transform={`translate(${drift % 72} ${(drift * 0.6) % 72})`}/>
      </svg>
      <div style={{position:"absolute", width:520, height:520, borderRadius:"50%", border:`1px solid ${accent}44`, right:-180, top:260 + drift, transform:`scale(${1 + Math.sin(frame/34)*0.04})`}}/>
    </AbsoluteFill>
  );
};
