import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
} from 'remotion';
import {theme} from '../../src/styles/theme';

const W = 1080;
const H = 1920;
const C = {
  ink: '#111713',
  dark: '#101A18',
  dark2: '#1B2925',
  paper: '#F5F5EF',
  white: '#FFFFFF',
  muted: '#69736C',
  line: '#DDE2D9',
  lime: '#C7F36B',
  lime2: '#A8D94E',
  red: '#FF6B5F',
  amber: '#F5BE58',
  blue: '#8CC8E8',
};
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const ease = Easing.out(Easing.cubic);

const rise = (frame: number, delay = 0, distance = 34): React.CSSProperties => {
  const p = interpolate(frame - delay, [0, 13], [0, 1], {...clamp, easing: ease});
  return {opacity: p, transform: `translate3d(0,${distance * (1 - p)}px,0)`};
};
const scaleIn = (frame: number, delay = 0): React.CSSProperties => {
  const p = interpolate(frame - delay, [0, 15], [0.86, 1], {...clamp, easing: ease});
  return {opacity: interpolate(frame - delay, [0, 8], [0, 1], clamp), transform: `scale(${p})`};
};
const pulse = (frame: number, period = 42) => 1 + Math.sin((frame / period) * Math.PI * 2) * 0.035;

const base: React.CSSProperties = {
  width: W, height: H, overflow: 'hidden', position: 'relative',
  fontFamily: 'Inter, Arial, sans-serif', boxSizing: 'border-box',
};
const eyebrow: React.CSSProperties = {
  fontSize: 25, lineHeight: 1.2, fontWeight: 800, letterSpacing: '0.12em',
};
const headline: React.CSSProperties = {
  fontSize: 100, lineHeight: 0.98, fontWeight: 900, letterSpacing: '-0.075em',
};
const copy: React.CSSProperties = {
  fontSize: 39, lineHeight: 1.32, fontWeight: 500, letterSpacing: '-0.035em',
};
const panel: React.CSSProperties = {
  background: C.white, border: `2px solid ${C.line}`, borderRadius: 28,
  boxShadow: '0 26px 70px rgba(10,20,15,.12)',
};
const pill: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  borderRadius: 999, padding: '13px 22px', fontSize: 23, fontWeight: 800,
  letterSpacing: '0.08em',
};

const Brand: React.FC<{dark?: boolean; section: string; index: string}> = ({dark, section, index}) => (
  <div style={{position:'absolute', left:76, right:76, top:86, display:'flex', alignItems:'center', justifyContent:'space-between', color:dark ? '#D9E2D9' : C.ink}}>
    <div style={{display:'flex', alignItems:'center', gap:15}}>
      <div style={{width:17,height:17,borderRadius:5,background:C.lime}}/>
      <span style={{...eyebrow,fontSize:22,letterSpacing:'0.1em'}}>HVAC FIELD NOTES</span>
      <span style={{fontSize:22,color:dark?'#829188':'#929A91'}}>/ {section}</span>
    </div>
    <span style={{...eyebrow,fontSize:21,color:dark?'#829188':'#929A91'}}>{index} / 08</span>
  </div>
);
const Progress: React.FC<{dark?:boolean; index:number}> = ({dark,index}) => (
  <div style={{position:'absolute',left:76,right:76,bottom:86,height:6,borderRadius:8,background:dark?'#33423B':'#DDE2D9',overflow:'hidden'}}>
    <div style={{height:'100%',width:`${(index/8)*100}%`,background:C.lime,borderRadius:8}}/>
  </div>
);
const Tag: React.FC<{children:React.ReactNode; color?:string; bg?:string}> = ({children,color=C.ink,bg=C.lime}) => (
  <div style={{...pill,color,background:bg}}>{children}</div>
);

const Hook: React.FC = () => {
  const f=useCurrentFrame();
  const glow=interpolate(f,[0,18,42],[0,0.22,0.08],clamp);
  return <AbsoluteFill style={{...base,background:C.dark,color:C.paper}}>
    <div style={{position:'absolute',inset:0,background:`radial-gradient(circle at 50% 43%, rgba(199,243,107,${glow}) 0%, transparent 47%)`}}/>
    <Brand dark section="THE PROBLEM" index="01"/>
    <div style={{position:'absolute',left:76,right:76,top:360}}>
      <div style={{...eyebrow,color:C.lime,...rise(f,0)}}>THE CALL YOU NEVER ANSWERED</div>
      <div style={{...headline,fontSize:142,marginTop:34,...rise(f,4)}}>MISSED<br/>CALLS<span style={{color:C.lime}}>.</span></div>
      <div style={{...headline,fontSize:77,lineHeight:1.05,marginTop:30,color:'#D5DED5',...rise(f,10)}}>COSTING YOU<br/><span style={{color:C.lime}}>JOBS.</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,bottom:300,display:'flex',alignItems:'center',gap:24,...rise(f,18)}}>
      <div style={{width:94,height:94,borderRadius:26,background:'#26362F',display:'flex',alignItems:'center',justifyContent:'center',fontSize:46}}>❄</div>
      <div><div style={{fontSize:27,color:'#91A198',fontWeight:700,letterSpacing:'0.1em'}}>AFTER HOURS</div><div style={{fontSize:45,fontWeight:800,marginTop:5}}>A no-heat call comes in.</div></div>
    </div>
    <Progress dark index={1}/>
  </AbsoluteFill>;
};

const Night: React.FC = () => {
  const f=useCurrentFrame();
  return <AbsoluteFill style={{...base,background:'#E9F0EB',color:C.ink}}>
    <Brand section="THE CUSTOMER" index="02"/>
    <div style={{position:'absolute',left:76,top:300,...rise(f)}}>
      <div style={{...eyebrow,color:'#65756B'}}>9:00 PM · WINTER NIGHT</div>
      <div style={{...headline,fontSize:92,marginTop:26}}>THE HOUSE<br/>IS GETTING<br/><span style={{color:'#729D35'}}>COLDER.</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,top:880,height:620,...panel,background:'#17231F',border:'none',padding:42,color:C.white,...scaleIn(f,7)}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <span style={{...eyebrow,color:'#9AA99F'}}>SMART THERMOSTAT</span><span style={{...pill,background:'#3B2925',color:'#FF9A83'}}>HEAT OFF</span>
      </div>
      <div style={{textAlign:'center',marginTop:65}}>
        <div style={{fontSize:150,fontWeight:800,letterSpacing:'-0.08em',lineHeight:1}}>62°</div>
        <div style={{fontSize:28,color:'#9AA99F',marginTop:14}}>INDOOR TEMPERATURE</div>
        <div style={{height:13,width:390,background:'#35433D',borderRadius:20,margin:'44px auto 0',overflow:'hidden'}}>
          <div style={{width:'35%',height:'100%',background:C.blue,borderRadius:20}}/>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',width:390,margin:'14px auto 0',fontSize:23,color:'#9AA99F'}}><span>62° NOW</span><span>70° SET</span></div>
      </div>
      <div style={{position:'absolute',bottom:38,left:42,right:42,borderTop:'1px solid #35433D',paddingTop:24,display:'flex',justifyContent:'space-between',fontSize:25,color:'#BBC7BE'}}><span>HOMEOWNER NEEDS HELP</span><span style={{color:C.red,fontWeight:800}}>NO HEAT</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,bottom:235,fontSize:38,fontWeight:800,...rise(f,14)}}>They reach for their phone.</div>
    <Progress index={2}/>
  </AbsoluteFill>;
};

const MissedCall: React.FC = () => {
  const f=useCurrentFrame();
  const ring=interpolate(f,[0,12,24,36,48],[0,1,0,1,0],clamp);
  return <AbsoluteFill style={{...base,background:C.paper,color:C.ink}}>
    <Brand section="NO ANSWER" index="03"/>
    <div style={{position:'absolute',left:76,top:300,...rise(f)}}>
      <div style={{...eyebrow,color:'#7A857B'}}>THEY CALL YOUR COMPANY</div>
      <div style={{...headline,fontSize:92,marginTop:25}}>NO ONE<br/><span style={{color:C.red}}>ANSWERS.</span></div>
    </div>
    <div style={{position:'absolute',left:180,top:760,width:720,height:820,borderRadius:74,background:'#18231F',boxShadow:'0 34px 80px rgba(10,20,15,.22)',padding:42,boxSizing:'border-box',color:C.white,...scaleIn(f,4)}}>
      <div style={{textAlign:'center',fontSize:24,color:'#A7B4AA',letterSpacing:'0.1em',fontWeight:700}}>INCOMING CALL</div>
      <div style={{width:150,height:150,borderRadius:50,background:'#34463C',margin:'52px auto 24px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:65,border:`5px solid rgba(199,243,107,${ring*.75})`,boxShadow:`0 0 0 ${ring*18}px rgba(199,243,107,.12)`}}>☎</div>
      <div style={{textAlign:'center',fontSize:47,fontWeight:800}}>Homeowner</div>
      <div style={{textAlign:'center',fontSize:25,color:'#A7B4AA',marginTop:12}}>Heating service · Incoming</div>
      <div style={{display:'flex',justifyContent:'space-between',marginTop:105,padding:'0 58px'}}>
        <div style={{textAlign:'center'}}><div style={{width:96,height:96,borderRadius:50,background:'#B63E3B',display:'flex',alignItems:'center',justifyContent:'center',fontSize:40}}>×</div><div style={{fontSize:20,color:'#A7B4AA',marginTop:16}}>DECLINE</div></div>
        <div style={{textAlign:'center'}}><div style={{width:96,height:96,borderRadius:50,background:'#405F37',display:'flex',alignItems:'center',justifyContent:'center',fontSize:40}}>☎</div><div style={{fontSize:20,color:'#A7B4AA',marginTop:16}}>ANSWER</div></div>
      </div>
      <div style={{position:'absolute',bottom:38,left:42,right:42,padding:22,borderRadius:18,background:'#3A2928',color:'#FF9A83',textAlign:'center',fontSize:27,fontWeight:800,letterSpacing:'0.08em'}}>MISSED CALL</div>
    </div>
    <Progress index={3}/>
  </AbsoluteFill>;
};

const SearchNext: React.FC = () => {
  const f=useCurrentFrame();
  return <AbsoluteFill style={{...base,background:'#F0F2EC',color:C.ink}}>
    <Brand section="THE NEXT OPTION" index="04"/>
    <div style={{position:'absolute',left:76,top:290,...rise(f)}}>
      <div style={{...eyebrow,color:'#738074'}}>THE CUSTOMER DOESN'T WAIT</div>
      <div style={{...headline,fontSize:88,marginTop:26}}>THEY CALL<br/>THE NEXT<br/><span style={{color:'#729D35'}}>COMPANY.</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,top:870,...rise(f,6)}}>
      <div style={{...panel,padding:28,borderRadius:24}}>
        <div style={{display:'flex',alignItems:'center',gap:18}}>
          <div style={{width:52,height:52,borderRadius:50,background:'#E7EBE4',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28}}>⌕</div>
          <div style={{fontSize:30,color:'#69736C'}}>HVAC repair near me</div>
          <div style={{marginLeft:'auto',fontSize:26,color:'#7C877E'}}>⌕</div>
        </div>
      </div>
      <div style={{marginTop:20,...panel,padding:30,borderRadius:24,opacity:.52,transform:'scale(.97)'}}>
        <div style={{fontSize:23,color:'#778279',fontWeight:800}}>SPONSORED</div>
        <div style={{fontSize:37,fontWeight:800,marginTop:12}}>Your HVAC Company</div>
        <div style={{fontSize:24,color:'#69736C',marginTop:8}}>Heating · Cooling · Service</div>
      </div>
      <div style={{marginTop:18,...panel,padding:30,borderRadius:24,border:`3px solid ${C.lime2}`,boxShadow:'0 22px 60px rgba(20,35,15,.15)',...scaleIn(f,17)}}>
        <div style={{display:'flex',justifyContent:'space-between'}}><div style={{fontSize:23,color:'#778279',fontWeight:800}}>NEXT RESULT</div><Tag>AVAILABLE</Tag></div>
        <div style={{fontSize:39,fontWeight:900,marginTop:18}}>Another HVAC Company</div>
        <div style={{fontSize:24,color:'#69736C',marginTop:8}}>24-hour heating service</div>
        <div style={{marginTop:24,display:'flex',gap:12}}><div style={{...pill,background:'#E8EEE3',fontSize:20}}>CALL</div><div style={{...pill,background:'#E8EEE3',fontSize:20}}>WEBSITE</div></div>
      </div>
    </div>
    <Progress index={4}/>
  </AbsoluteFill>;
};

const CompetitorWins: React.FC = () => {
  const f=useCurrentFrame();
  const items=[{n:'01',title:'CALL ANSWERED',sub:'A real person picks up.',icon:'☎'},{n:'02',title:'VISIT BOOKED',sub:'The appointment is set.',icon:'▣'},{n:'03',title:'JOB SECURED',sub:'The customer chooses them.',icon:'✓'}];
  return <AbsoluteFill style={{...base,background:C.dark,color:C.paper}}>
    <Brand dark section="THE OUTCOME" index="05"/>
    <div style={{position:'absolute',left:76,top:300,...rise(f)}}>
      <div style={{...eyebrow,color:C.lime}}>WHILE YOU'RE UNAVAILABLE</div>
      <div style={{...headline,fontSize:92,marginTop:24}}>THE OTHER<br/>COMPANY<br/><span style={{color:C.lime}}>GETS THE JOB.</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,top:900,display:'flex',flexDirection:'column',gap:20}}>
      {items.map((it,i)=>{
        const p=interpolate(f,[8+i*13,20+i*13],[0,1],{...clamp,easing:ease});
        return <div key={it.n} style={{height:174,borderRadius:25,background:i===2?'#D9F4A7':'#24332D',display:'flex',alignItems:'center',padding:'0 28px',gap:24,opacity:p,transform:`translateX(${(1-p)*50}px)`,boxSizing:'border-box',color:i===2?C.ink:C.paper}}>
          <div style={{width:100,height:100,borderRadius:22,background:i===2?C.ink:'#35483E',color:i===2?C.lime:C.lime,display:'flex',alignItems:'center',justifyContent:'center',fontSize:46,fontWeight:900}}>{it.icon}</div>
          <div><div style={{fontSize:34,fontWeight:900,letterSpacing:'-0.02em'}}>{it.title}</div><div style={{fontSize:25,marginTop:8,color:i===2?'#52604F':'#AAB9AE'}}>{it.sub}</div></div>
          <div style={{marginLeft:'auto',fontSize:35,fontWeight:900}}>→</div>
        </div>;
      })}
    </div>
    <div style={{position:'absolute',left:76,right:76,bottom:210,fontSize:30,color:'#AAB9AE',...rise(f,45)}}>One unanswered call can change who gets the work.</div>
    <Progress dark index={5}/>
  </AbsoluteFill>;
};

const HiddenLoss: React.FC = () => {
  const f=useCurrentFrame();
  return <AbsoluteFill style={{...base,background:'#F0F2EC',color:C.ink}}>
    <Brand section="THE HIDDEN LOSS" index="06"/>
    <div style={{position:'absolute',left:76,top:280,...rise(f)}}>
      <div style={{...eyebrow,color:'#778279'}}>YOU PAID TO MAKE THE PHONE RING</div>
      <div style={{...headline,fontSize:84,marginTop:24}}>YOUR LOG<br/>SHOWS THE<br/><span style={{color:C.red}}>MISSED CALL.</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,top:820,...rise(f,7)}}>
      <div style={{...panel,padding:30,borderRadius:26}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontSize:27,fontWeight:900}}>CALL ACTIVITY</div><div style={{fontSize:22,color:'#778279'}}>TODAY</div>
        </div>
        <div style={{height:2,background:C.line,margin:'24px 0'}}/>
        <div style={{display:'flex',alignItems:'center',gap:20}}>
          <div style={{width:66,height:66,borderRadius:18,background:'#FBE7E4',display:'flex',alignItems:'center',justifyContent:'center',fontSize:31,color:C.red}}>↙</div>
          <div style={{flex:1}}><div style={{fontSize:29,fontWeight:800}}>Incoming call</div><div style={{fontSize:22,color:'#778279',marginTop:5}}>9:00 PM · Heating service</div></div>
          <div style={{...pill,background:'#FBE7E4',color:'#C64E46',fontSize:19}}>MISSED</div>
        </div>
        <div style={{height:2,background:C.line,margin:'24px 0'}}/>
        <div style={{fontSize:21,color:'#778279',fontWeight:800,letterSpacing:'0.08em'}}>WHAT THE LOG CANNOT SHOW</div>
        <div style={{marginTop:18,borderRadius:18,background:'#17231F',padding:24,color:C.white,display:'flex',alignItems:'center',gap:20,...scaleIn(f,20)}}>
          <div style={{width:64,height:64,borderRadius:18,background:'#34463C',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32}}>?</div>
          <div><div style={{fontSize:28,fontWeight:900}}>The job you may have lost</div><div style={{fontSize:21,color:'#A7B4AA',marginTop:5}}>An opportunity you can't see in this log.</div></div>
        </div>
      </div>
    </div>
    <div style={{position:'absolute',left:76,right:76,bottom:230,fontSize:34,fontWeight:800,...rise(f,28)}}>You see the missed call. Not the customer who moved on.</div>
    <Progress index={6}/>
  </AbsoluteFill>;
};

const AIAnswer: React.FC = () => {
  const f=useCurrentFrame();
  const wave=[0,1,2,3,4,5,6].map((n)=>18+Math.abs(Math.sin((f+n*3)/7))*42);
  return <AbsoluteFill style={{...base,background:C.dark,color:C.paper}}>
    <Brand dark section="THE SOLUTION" index="07"/>
    <div style={{position:'absolute',left:76,top:310,...rise(f)}}>
      <div style={{...eyebrow,color:C.lime}}>WHEN YOUR TEAM CAN'T PICK UP</div>
      <div style={{...headline,fontSize:100,marginTop:26}}>YOUR AI CSR<br/><span style={{color:C.lime}}>ANSWERS.</span></div>
    </div>
    <div style={{position:'absolute',left:115,right:115,top:830,height:620,borderRadius:42,background:'#22332B',border:'2px solid #3B5143',padding:38,boxSizing:'border-box',...scaleIn(f,8)}}>
      <div style={{display:'flex',alignItems:'center',gap:22}}>
        <div style={{width:92,height:92,borderRadius:28,background:C.lime,color:C.ink,display:'flex',alignItems:'center',justifyContent:'center',fontSize:45,fontWeight:900}}>AI</div>
        <div><div style={{fontSize:34,fontWeight:900}}>AI Customer Service</div><div style={{fontSize:23,color:'#AAB9AE',marginTop:7}}>A call is being handled</div></div>
        <div style={{marginLeft:'auto',width:16,height:16,borderRadius:50,background:C.lime,boxShadow:'0 0 24px rgba(199,243,107,.7)'}}/>
      </div>
      <div style={{marginTop:90,textAlign:'center'}}>
        <div style={{fontSize:23,color:'#AAB9AE',fontWeight:800,letterSpacing:'0.12em'}}>INCOMING CALL</div>
        <div style={{fontSize:62,fontWeight:900,marginTop:15}}>ANSWERED</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:12,height:90,marginTop:30}}>
          {wave.map((h,i)=><div key={i} style={{width:13,height:h,borderRadius:20,background:C.lime}}/>)}
        </div>
        <div style={{fontSize:25,color:'#AAB9AE',marginTop:25}}>Listening · Capturing the request</div>
      </div>
      <div style={{position:'absolute',bottom:32,left:38,right:38,display:'flex',justifyContent:'space-between',fontSize:21,color:'#AAB9AE',borderTop:'1px solid #3B5143',paddingTop:22}}><span>NO HUMAN PICKUP REQUIRED</span><span style={{color:C.lime,fontWeight:900}}>LIVE</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,bottom:220,fontSize:34,fontWeight:800,...rise(f,20)}}>The call doesn't have to end at voicemail.</div>
    <Progress dark index={7}/>
  </AbsoluteFill>;
};

const BookVisit: React.FC = () => {
  const f=useCurrentFrame();
  const fields=[['CUSTOMER','Jordan Miller'],['SERVICE','No heat · Heating system'],['ADDRESS','Customer address captured']];
  return <AbsoluteFill style={{...base,background:'#EDF2E9',color:C.ink}}>
    <Brand section="CAPTURE + BOOK" index="08"/>
    <div style={{position:'absolute',left:76,top:280,...rise(f)}}>
      <div style={{...eyebrow,color:'#71816F'}}>FROM CONVERSATION TO CALENDAR</div>
      <div style={{...headline,fontSize:88,marginTop:24}}>DETAILS<br/>CAPTURED.<br/><span style={{color:'#729D35'}}>VISIT BOOKED.</span></div>
    </div>
    <div style={{position:'absolute',left:76,right:76,top:830,...rise(f,7)}}>
      <div style={{...panel,padding:30,borderRadius:26}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontSize:28,fontWeight:900}}>SERVICE REQUEST</div><Tag>CAPTURED</Tag>
        </div>
        {fields.map(([k,v],i)=><div key={k} style={{padding:'22px 0',borderBottom:i===2?'none':`2px solid ${C.line}`}}>
          <div style={{fontSize:19,fontWeight:900,color:'#7A857B',letterSpacing:'0.1em'}}>{k}</div>
          <div style={{fontSize:29,fontWeight:800,marginTop:8}}>{v}</div>
        </div>)}
      </div>
      <div style={{display:'flex',justifyContent:'center',fontSize:55,color:'#8CA65D',fontWeight:900,margin:'18px 0'}}>↓</div>
      <div style={{...panel,padding:30,borderRadius:26,background:'#17231F',color:C.white,border:'none',...scaleIn(f,23)}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontSize:27,fontWeight:900}}>SERVICE VISIT</div><Tag color={C.ink}>BOOKED</Tag>
        </div>
        <div style={{fontSize:43,fontWeight:900,marginTop:24}}>Appointment confirmed</div>
        <div style={{fontSize:24,color:'#AAB9AE',marginTop:10}}>The customer is on the schedule.</div>
        <div style={{display:'flex',gap:12,marginTop:30,alignItems:'center'}}>
          <div style={{width:62,height:62,borderRadius:18,background:'#34463C',display:'flex',alignItems:'center',justifyContent:'center',fontSize:30}}>▦</div>
          <div style={{fontSize:22,color:'#D5DED5'}}>Service calendar updated</div>
        </div>
      </div>
    </div>
    <Progress index={8}/>
  </AbsoluteFill>;
};

const CTA: React.FC = () => {
  const f=useCurrentFrame();
  const p=interpolate(f,[0,14],[0.92,1],{...clamp,easing:ease});
  return <AbsoluteFill style={{...base,background:C.dark,color:C.paper}}>
    <div style={{position:'absolute',inset:0,background:'radial-gradient(circle at 50% 48%, rgba(199,243,107,.18), transparent 52%)'}}/>
    <Brand dark section="TAKE ACTION" index="08"/>
    <div style={{position:'absolute',left:76,right:76,top:440,textAlign:'center'}}>
      <div style={{...eyebrow,color:C.lime,...rise(f)}}>DON'T LET THE NEXT CALL GO UNANSWERED</div>
      <div style={{...headline,fontSize:110,marginTop:42,...rise(f,5)}}>COMMENT</div>
      <div style={{fontSize:148,fontWeight:950,letterSpacing:'-0.08em',color:C.lime,marginTop:8,transform:`scale(${p})`}}>“DEMO”</div>
      <div style={{width:220,height:8,background:C.lime,borderRadius:10,margin:'35px auto 0',transform:`scaleX(${interpolate(f,[8,24],[0,1],clamp)})`}}/>
      <div style={{fontSize:43,lineHeight:1.25,fontWeight:600,color:'#D5DED5',marginTop:48,...rise(f,15)}}>Hear who could be answering<br/>your next call.</div>
    </div>
    <div style={{position:'absolute',left:170,right:170,bottom:280,border:'2px solid #405348',borderRadius:28,padding:26,display:'flex',alignItems:'center',gap:22,background:'#1C2A24',...rise(f,24)}}>
      <div style={{width:70,height:70,borderRadius:22,background:C.lime,color:C.ink,display:'flex',alignItems:'center',justifyContent:'center',fontSize:34}}>☎</div>
      <div><div style={{fontSize:26,fontWeight:900}}>NEXT INCOMING CALL</div><div style={{fontSize:22,color:'#AAB9AE',marginTop:5}}>Could be answered.</div></div>
      <div style={{marginLeft:'auto',width:15,height:15,borderRadius:50,background:C.lime}}/>
    </div>
    <Progress dark index={8}/>
  </AbsoluteFill>;
};

export const Video001: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={185}><Hook/></Sequence>
    <Sequence from={185} durationInFrames={92}><Night/></Sequence>
    <Sequence from={277} durationInFrames={130}><MissedCall/></Sequence>
    <Sequence from={407} durationInFrames={138}><SearchNext/></Sequence>
    <Sequence from={545} durationInFrames={229}><CompetitorWins/></Sequence>
    <Sequence from={774} durationInFrames={101}><HiddenLoss/></Sequence>
    <Sequence from={875} durationInFrames={101}><AIAnswer/></Sequence>
    <Sequence from={976} durationInFrames={139}><BookVisit/></Sequence>
  </AbsoluteFill>
);

export const Video001CTA: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={185}><Hook/></Sequence>
    <Sequence from={185} durationInFrames={92}><Night/></Sequence>
    <Sequence from={277} durationInFrames={130}><MissedCall/></Sequence>
    <Sequence from={407} durationInFrames={138}><SearchNext/></Sequence>
    <Sequence from={545} durationInFrames={229}><CompetitorWins/></Sequence>
    <Sequence from={774} durationInFrames={101}><HiddenLoss/></Sequence>
    <Sequence from={875} durationInFrames={101}><AIAnswer/></Sequence>
    <Sequence from={976} durationInFrames={117}><BookVisit/></Sequence>
    <Sequence from={1093} durationInFrames={22}><CTA/></Sequence>
  </AbsoluteFill>
);
