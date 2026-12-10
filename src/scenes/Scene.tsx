import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring} from "remotion";
import {Server, Globe2, MousePointer2, Router, ArrowLeftRight, Database, Zap, MonitorSmartphone} from "lucide-react";
import {Backdrop} from "../components/Backdrop";
import {ImpactText} from "../components/ImpactText";
import {theme} from "../theme";
import type {SceneData} from "../config";

const icons = [Globe2, Server, Router, Database, Zap, MonitorSmartphone];

export const Scene: React.FC<{scene: SceneData; index: number; duration: number}> = ({scene,index,duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = 1 + Math.sin(frame/8)*0.035;
  const lift = spring({frame, fps, config:{damping:14, stiffness:100}});
  const Icon = icons[index % icons.length];
  const isFlow = scene.visual === "flow" || scene.visual === "network";
  return (
    <AbsoluteFill>
      <Backdrop accent={scene.accent}/>
      <ImpactText title={scene.title} subtitle={scene.eyebrow} accent={scene.accent}/>
      <div style={{position:"absolute", left:72, right:72, bottom:"22%", height:360, borderRadius:32, background:"linear-gradient(145deg,rgba(23,34,59,.92),rgba(10,17,34,.84))", border:`1px solid ${scene.accent}66`, boxShadow:`0 24px 90px ${scene.accent}18`, transform:`translateY(${(1-lift)*60}px)`, overflow:"hidden"}}>
        <div style={{position:"absolute",top:24,left:28,color:theme.colors.muted,fontSize:20,fontFamily:theme.fonts.latin}}>FMS / EXPLAINED  •  {String(index+1).padStart(2,"0")}</div>
        {isFlow ? (
          <svg viewBox="0 0 900 300" width="100%" height="100%" style={{position:"absolute",inset:0}}>
            <path d="M110 155 C270 30 390 280 520 155 S730 35 800 155" stroke={scene.accent} strokeWidth="5" fill="none" strokeDasharray="12 14" opacity=".8"/>
            {[110,520,800].map((x,i)=><g key={x} transform={`translate(${x} 155)`}><circle r={58*pulse} fill={scene.accent} opacity=".12"/><circle r="43" fill="#101A31" stroke={scene.accent} strokeWidth="3"/><foreignObject x="-25" y="-25" width="50" height="50"><div style={{display:"grid",placeItems:"center",height:"100%",color:scene.accent}}>{i===0?<MonitorSmartphone size={38}/>:i===1?<Router size={38}/>:<Server size={38}/>}</div></foreignObject></g>)}
            <circle cx={interpolate(frame,[0,duration],[110,800],{extrapolateRight:"clamp"})} cy="155" r="12" fill="#FFFFFF"/>
          </svg>
        ) : (
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",gap:42}}>
            <div style={{width:170,height:170,borderRadius:34,display:"grid",placeItems:"center",background:`${scene.accent}20`,border:`2px solid ${scene.accent}`,color:scene.accent,transform:`scale(${pulse}) rotate(${Math.sin(frame/18)*3}deg)`}}><Icon size={88}/></div>
            <ArrowLeftRight color={scene.accent} size={54}/>
            <div style={{width:170,height:170,borderRadius:34,display:"grid",placeItems:"center",background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.25)",color:theme.colors.text}}><MousePointer2 size={78}/></div>
          </div>
        )}
        <div dir="rtl" style={{position:"absolute",bottom:24,right:30,left:30,color:theme.colors.muted,fontFamily:theme.fonts.arabic,fontSize:25,textAlign:"right"}}>{scene.subtitle}</div>
      </div>
      <div dir="rtl" style={{position:"absolute",bottom:92,left:72,right:72,display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:theme.fonts.arabic,color:theme.colors.muted,fontSize:20}}>
        <span>FMS • تبسيط التقنية</span><span>{index+1} / 6</span>
      </div>
      <Sequence from={0} durationInFrames={duration}><Audio src={staticFile(`audio/scene-${scene.id}.mp3`)} /></Sequence>
    </AbsoluteFill>
  );
};
