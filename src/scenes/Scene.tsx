import React from "react";
import {
  AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig,
  interpolate, spring
} from "remotion";
import {
  Smartphone, Flame, BatteryLow, Cpu, Github, Workflow, Cloud, FileVideo,
  ArrowDown, CheckCircle2, Zap, Download, Code2, CloudUpload, HardDrive,
  Gauge, MousePointer2, Sparkles, Server, Terminal
} from "lucide-react";
import {Backdrop} from "../components/Backdrop";
import {theme} from "../theme";
import type {SceneData} from "../config";

const ease = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const panel: React.CSSProperties = {
  background: "linear-gradient(145deg, rgba(21,32,51,.96), rgba(10,17,29,.94))",
  border: "1px solid rgba(148,163,184,.18)",
  borderRadius: 30,
  boxShadow: "0 24px 80px rgba(0,0,0,.28)"
};

const Label: React.FC<{children: React.ReactNode; color?: string}> = ({children,color=theme.colors.primary}) => (
  <span style={{fontFamily:theme.fonts.latin,fontSize:20,fontWeight:800,letterSpacing:2,color,textTransform:"uppercase"}}>{children}</span>
);

const Scene: React.FC<{scene: SceneData; index: number; duration: number}> = ({scene,index,duration}) => {
  const frame = useCurrentFrame();
  const {fps,width,height} = useVideoConfig();
  const s = height / 1920;
  const m = 72*s;
  const entrance = spring({frame,fps,config:{damping:14,stiffness:105,mass:.8}});
  const punch = interpolate(frame,[0,7,15],[.91,1.045,1],ease);
  const opacity = interpolate(frame,[0,8],[0,1],ease);
  const drift = Math.sin(frame/15)*5*s;
  const accent = scene.accent;
  const textStyle: React.CSSProperties = {fontFamily:theme.fonts.arabic,color:theme.colors.text,direction:"rtl",textAlign:"right"};
  const cardStyle: React.CSSProperties = {...panel,padding:28*s};
  const slide = (delay:number) => {
    const v = spring({frame:Math.max(0,frame-delay),fps,config:{damping:13,stiffness:120}});
    return {opacity:interpolate(frame,[delay,delay+8],[0,1],ease),transform:`translateY(${(1-v)*70*s}px) scale(${.96+.04*v})`};
  };
  const top = (
    <div style={{position:"absolute",top:92*s,left:m,right:m,...textStyle,opacity}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:34*s}}>
        <Label color={accent}>FMS / CLOUD LAB</Label>
        <span style={{fontFamily:theme.fonts.latin,color:theme.colors.muted,fontSize:19*s,letterSpacing:2}}>EP. 01 — 2026</span>
      </div>
      <div style={{color:accent,fontSize:27*s,fontWeight:800,marginBottom:18*s}}>{scene.eyebrow}</div>
      <div style={{fontSize:68*s,lineHeight:1.24,fontWeight:900,textShadow:`0 10px 42px ${accent}28`}}>{scene.title}</div>
      <div style={{fontSize:29*s,lineHeight:1.5,color:theme.colors.muted,marginTop:20*s,fontWeight:600}}>{scene.subtitle}</div>
    </div>
  );
  const phone = (size:number) => (
    <div style={{width:size*s,height:size*1.55*s,borderRadius:34*s,border:`3px solid ${accent}`,background:"#0B1220",display:"grid",placeItems:"center",boxShadow:`0 0 50px ${accent}28,inset 0 0 25px ${accent}12`,position:"relative"}}>
      <div style={{position:"absolute",top:12*s,width:70*s,height:8*s,borderRadius:9*s,background:"#334155"}}/>
      <Smartphone size={size*.52*s} color={accent} strokeWidth={1.5}/>
      <div style={{position:"absolute",bottom:18*s,width:"62%",height:7*s,borderRadius:9*s,background:accent,opacity:.65}}/>
    </div>
  );
  let visual: React.ReactNode = null;

  if (scene.visual === "hook") {
    const ripple = [0,1,2].map((n)=>1+((frame+n*12)%54)/54*1.25);
    visual = (
      <div style={{position:"absolute",top:790*s,left:0,right:0,height:700*s,display:"grid",placeItems:"center"}}>
        <div style={{position:"absolute",width:520*s,height:520*s,borderRadius:"50%",background:`radial-gradient(circle,${accent}35,transparent 68%)`}}/>
        {ripple.map((r,i)=><div key={i} style={{position:"absolute",width:270*s*r,height:270*s*r,borderRadius:"50%",border:`2px solid ${accent}`,opacity:.34-i*.07}}/>)}
        <div style={{transform:`translateY(${drift}px) scale(${punch})`}}>{phone(260)}</div>
        <div style={{position:"absolute",bottom:20*s,left:m,right:m,...cardStyle,...textStyle,display:"flex",justifyContent:"space-between",alignItems:"center",...slide(14)}}>
          <div><Label>LOCAL DEVICE</Label><div style={{fontSize:27*s,fontWeight:800,marginTop:10*s}}>كتابة وتخطيط فقط</div></div>
          <Code2 size={58*s} color={accent}/>
        </div>
        <div style={{position:"absolute",top:10*s,right:100*s,width:16*s,height:16*s,background:"#E0F2FE",borderRadius:"50%",boxShadow:`0 0 40px 18px ${accent}55`,opacity:interpolate(frame,[0,5,10],[0,1,0],{extrapolateRight:"clamp"})}}/>
      </div>
    );
  } else if (scene.visual === "problem") {
    const issues = [
      {icon:Flame,title:"حرارة مرتفعة",detail:"المعالج يعمل تحت الضغط",color:"#FB7185"},
      {icon:BatteryLow,title:"استنزاف البطارية",detail:"جلسات طويلة واستهلاك مستمر",color:"#F59E0B"},
      {icon:Cpu,title:"أدوات ثقيلة",detail:"FFmpeg • Browser • Build",color:"#A855F7"}
    ];
    visual = (
      <div style={{position:"absolute",top:770*s,left:m,right:m}}>
        {issues.map((item,i)=>{const I=item.icon;return <div key={item.title} style={{...cardStyle,...slide(4+i*9),display:"flex",alignItems:"center",gap:24*s,marginBottom:22*s,...textStyle}}>
          <div style={{width:100*s,height:100*s,borderRadius:24*s,background:`${item.color}18`,border:`1px solid ${item.color}66`,display:"grid",placeItems:"center",flexShrink:0}}><I size={52*s} color={item.color}/></div>
          <div style={{flex:1}}><div style={{fontSize:32*s,fontWeight:900}}>{item.title}</div><div style={{fontSize:23*s,color:theme.colors.muted,marginTop:8*s}}>{item.detail}</div></div>
          <Zap size={28*s} color={item.color}/>
        </div>})}
        <div style={{...cardStyle,...slide(34),marginTop:34*s,...textStyle}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:24*s,fontWeight:800}}><span>قدرة الهاتف المتاحة</span><span style={{color:"#FB7185"}}>تتناقص</span></div>
          <div style={{height:18*s,background:"#263449",borderRadius:20*s,marginTop:20*s,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.max(12,100-frame*.72)}%`,background:"linear-gradient(90deg,#FB7185,#F59E0B)",borderRadius:20*s}}/></div>
        </div>
      </div>
    );
  } else if (scene.visual === "pipeline") {
    const nodes = [
      {icon:Smartphone,name:"الجوال",desc:"تخطيط + كتابة الكود",color:"#38BDF8"},
      {icon:Github,name:"GitHub",desc:"push / workflow_dispatch",color:"#E2E8F0"},
      {icon:Workflow,name:"Actions",desc:"تثبيت • بناء • رندر",color:"#A855F7"},
      {icon:FileVideo,name:"Artifacts",desc:"MP4 جاهز للتحميل",color:"#22C55E"}
    ];
    const draw = interpolate(frame,[5,75],[0,1],{...ease});
    visual = (
      <div style={{position:"absolute",top:735*s,left:m,right:m}}>
        <svg viewBox="0 0 900 950" style={{position:"absolute",width:"100%",height:950*s,top:0,left:0,overflow:"visible"}}>
          <path d="M450 90 V850" stroke="#334155" strokeWidth="8" strokeLinecap="round" fill="none"/>
          <path d="M450 90 V850" stroke={accent} strokeWidth="5" strokeLinecap="round" fill="none" strokeDasharray="900" strokeDashoffset={900*(1-draw)}/>
          <circle cx="450" cy={90+760*draw} r="13" fill="#F8FAFC" style={{filter:`drop-shadow(0 0 14px ${accent})`}}/>
        </svg>
        {nodes.map((node,i)=>{const I=node.icon;return <div key={node.name} style={{position:"relative",display:"flex",alignItems:"center",gap:24*s,marginBottom:26*s,...cardStyle,...slide(5+i*10),borderColor:`${node.color}66`,minHeight:148*s}}>
          <div style={{width:92*s,height:92*s,borderRadius:25*s,background:`${node.color}18`,display:"grid",placeItems:"center",border:`1px solid ${node.color}88`,flexShrink:0}}><I size={49*s} color={node.color}/></div>
          <div style={{flex:1,...textStyle}}><div style={{fontFamily:node.name==="الجوال"?theme.fonts.arabic:theme.fonts.latin,fontSize:34*s,fontWeight:900,direction:"rtl"}}>{node.name}</div><div style={{fontSize:23*s,color:theme.colors.muted,marginTop:7*s}}>{node.desc}</div></div>
          {i===3?<CheckCircle2 size={42*s} color={node.color}/>:<ArrowDown size={30*s} color={accent}/>}
        </div>})}
      </div>
    );
  } else if (scene.visual === "benefits") {
    const benefits = [
      {n:"01",icon:Gauge,title:"تكلفة ضمن الحدود",detail:"استخدام مجاني بحسب نوع المستودع والخطة",color:"#38BDF8"},
      {n:"02",icon:Zap,title:"أتمتة كاملة",detail:"تثبيت وبناء ورندر بخطوات متكررة",color:"#A855F7"},
      {n:"03",icon:Download,title:"ملفات قابلة للتحميل",detail:"احفظ MP4 وتقارير الجودة في Artifacts",color:"#22C55E"}
    ];
    visual = <div style={{position:"absolute",top:780*s,left:m,right:m}}>
      {benefits.map((b,i)=>{const I=b.icon;const entranceStyle=slide(5+i*12);const shake=frame>12+i*12&&frame<20+i*12?Math.sin(frame*2.8)*3*s:0;return <div key={b.n} style={{...cardStyle,...entranceStyle,display:"flex",alignItems:"center",gap:22*s,marginBottom:28*s,transform:`${entranceStyle.transform} translateX(${shake}px)`,borderColor:`${b.color}66`,...textStyle}}>
        <div style={{fontFamily:theme.fonts.latin,fontSize:38*s,fontWeight:900,color:b.color}}>{b.n}</div>
        <div style={{width:86*s,height:86*s,borderRadius:24*s,background:`${b.color}18`,display:"grid",placeItems:"center"}}><I size={46*s} color={b.color}/></div>
        <div style={{flex:1}}><div style={{fontSize:30*s,fontWeight:900}}>{b.title}</div><div style={{fontSize:21*s,color:theme.colors.muted,marginTop:8*s,lineHeight:1.5}}>{b.detail}</div></div>
      </div>})}
      <div style={{...cardStyle,...slide(47),display:"flex",alignItems:"center",gap:16*s,background:"rgba(34,197,94,.09)",borderColor:"rgba(34,197,94,.35)",...textStyle}}>
        <CheckCircle2 size={40*s} color={theme.colors.success}/><div style={{fontSize:21*s,color:theme.colors.muted}}>تحقق دائماً من حصتك وحدود الاستخدام في إعدادات GitHub.</div>
      </div>
    </div>;
  } else {
    const glow = .7+Math.sin(frame/9)*.12;
    visual = <div style={{position:"absolute",top:800*s,left:m,right:m,display:"grid",justifyItems:"center",gap:42*s}}>
      <div style={{width:330*s,height:330*s,borderRadius:70*s,background:"linear-gradient(145deg,rgba(34,197,94,.2),rgba(56,189,248,.08))",border:"2px solid rgba(34,197,94,.65)",display:"grid",placeItems:"center",boxShadow:`0 0 90px rgba(34,197,94,${glow*.22})`,transform:`scale(${punch}) rotate(${Math.sin(frame/20)*2}deg)`}}>
        <div style={{position:"absolute",top:24*s,right:24*s}}><Sparkles size={40*s} color="#A855F7"/></div><CloudUpload size={150*s} color="#22C55E" strokeWidth={1.5}/>
      </div>
      <div style={{...cardStyle,width:"100%",textAlign:"center",...textStyle,...slide(18)}}>
        <div style={{fontFamily:theme.fonts.latin,color:theme.colors.success,fontSize:24*s,fontWeight:900,letterSpacing:3}}>YOUR IDEA → CLOUD RENDER</div>
        <div style={{fontSize:32*s,fontWeight:900,marginTop:18*s}}>ابدأ أول رندر سحابي من جوالك</div>
        <div style={{fontSize:23*s,color:theme.colors.muted,marginTop:12*s}}>اكتب • ارفع • شغّل • حمّل</div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:20*s,color:theme.colors.muted,fontFamily:theme.fonts.latin,fontSize:22*s,...slide(28)}}>
        <Terminal size={34*s} color={accent}/> FMS / BUILD WITHOUT LIMITS
      </div>
    </div>;
  }

  const flash = scene.visual==="hook" ? interpolate(frame,[0,2,8],[.0,.22,0],{extrapolateRight:"clamp"}) : 0;
  return (
    <AbsoluteFill>
      <Backdrop accent={accent}/>
      {top}
      {visual}
      <div style={{position:"absolute",bottom:70*s,left:m,right:m,display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:theme.fonts.latin,color:theme.colors.muted,fontSize:18*s,letterSpacing:1}}>
        <span>FMS • BUILD IN THE CLOUD</span>
        <span>{String(index+1).padStart(2,"0")} / 05</span>
      </div>
      {flash>0&&<AbsoluteFill style={{background:"#E0F2FE",opacity:flash,pointerEvents:"none"}}/>}
      <Audio src={staticFile(`audio/scene-${scene.id}.mp3`)} />
      <Sequence from={0}><Audio src={staticFile(index===0||index===3?"audio/impact.wav": "audio/whoosh.wav")} volume={0.23}/></Sequence>
      <Sequence from={Math.max(0,Math.floor(duration*.18))}><Audio src={staticFile("audio/pop.wav")} volume={0.12}/></Sequence>
    </AbsoluteFill>
  );
};

export {Scene};
