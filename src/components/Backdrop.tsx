import React from "react";
import {AbsoluteFill, useCurrentFrame, interpolate} from "remotion";
import {theme} from "../theme";

export const Backdrop: React.FC<{accent: string}> = ({accent}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame,[0,1800],[0,90],{extrapolateRight:"clamp"});
  return (
    <AbsoluteFill style={{background:`radial-gradient(circle at ${65+Math.sin(frame/55)*8}% ${28+Math.cos(frame/70)*7}%, ${accent}28 0%, transparent 38%), linear-gradient(150deg, ${theme.colors.background}, #111827 62%, #090D16)`}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position:"absolute",opacity:.62}}>
        <defs><pattern id="fms-cloud-grid" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0 L0 0 0 72" fill="none" stroke={theme.colors.grid} strokeWidth="1"/></pattern></defs>
        <rect width="1080" height="1920" fill="url(#fms-cloud-grid)" transform={`translate(${drift%72} ${(drift*.6)%72})`}/>
      </svg>
      <div style={{position:"absolute",width:560,height:560,borderRadius:"50%",border:`1px solid ${accent}38`,right:-220,top:280+drift,transform:`scale(${1+Math.sin(frame/34)*.045})`}}/>
      <div style={{position:"absolute",width:340,height:340,borderRadius:"50%",border:`1px solid ${theme.colors.secondary}30`,left:-190,bottom:300-drift*.3}}/>
    </AbsoluteFill>
  );
};
