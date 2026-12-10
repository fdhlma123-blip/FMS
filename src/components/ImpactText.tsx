import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {theme} from "../theme";

export const ImpactText: React.FC<{title: string; subtitle: string; accent: string}> = ({title, subtitle, accent}) => {
  const frame = useCurrentFrame();
  const {fps,height} = useVideoConfig();
  const scale = height / 1920;
  const entrance = spring({frame, fps, config:{damping:13, stiffness:115, mass:0.8}});
  const opacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight:"clamp"});
  const punch = interpolate(frame, [0, 9, 18], [0.88, 1.06, 1], {extrapolateRight:"clamp"});
  return (
    <div dir="rtl" style={{position:"absolute", top:"25%", left:72*scale, right:72*scale, textAlign:"right", opacity, transform:`translateY(${(1-entrance)*75*scale}px) scale(${punch})`, fontFamily:theme.fonts.arabic}}>
      <div style={{display:"inline-block", color:accent, fontSize:27*scale, fontWeight:800, letterSpacing:1, marginBottom:26*scale}}>{subtitle}</div>
      <div style={{fontSize:76*scale, lineHeight:1.24, fontWeight:900, color:theme.colors.text, textShadow:`0 12px 50px ${accent}38`}}>{title}</div>
    </div>
  );
};
