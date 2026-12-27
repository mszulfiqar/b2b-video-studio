import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {theme} from '../../src/styles/theme';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const rise = (frame: number, delay = 0, distance = 70) =>
  interpolate(frame - delay, [0, 11], [distance, 0], clamp);
const appear = (frame: number, delay = 0) =>
  interpolate(frame - delay, [0, 7], [0, 1], clamp);
const pop = (frame: number, delay = 0) =>
  interpolate(frame - delay, [0, 10], [0.88, 1], clamp);

const Topline: React.FC<{label: string; dark?: boolean; count: string}> = ({label, dark = false, count}) => (
  <div style={{position: 'absolute', top: 76, left: 72, right: 72, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: theme.fonts.body}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 13, height: 13, borderRadius: 3, background: theme.colors.green}} />
      <span style={{fontSize: 20, fontWeight: 800, letterSpacing: '0.08em', color: dark ? '#F7F7F2' : theme.colors.ink}}>B2B FIELD NOTES</span>
      <span style={{fontSize: 17, color: dark ? '#777970' : '#999B91'}}>/ {label}</span>
    </div>
    <span style={{fontSize: 18, fontWeight: 700, color: dark ? '#777970' : '#999B91'}}>{count}</span>
  </div>
);

const BrowserWindow: React.FC<{frame: number; compact?: boolean}> = ({frame, compact = false}) => {
  const width = compact ? 420 : 850;
  const height = compact ? 510 : 650;
  return (
    <div style={{width, height, borderRadius: 25, overflow: 'hidden', background: '#FFFFFF', border: '2px solid #E6E7DF', boxShadow: '0 30px 70px rgba(23,23,23,.16)', transform: `translateY(${rise(frame, 5, 110)}px) rotate(-2deg) scale(${pop(frame, 4)})`, opacity: appear(frame, 2), fontFamily: theme.fonts.body}}>
      <div style={{height: 48, background: '#ECEDE8', display: 'flex', alignItems: 'center', padding: '0 18px', gap: 8}}>
        {['#F18A75', '#E9C45C', '#82C58A'].map((c) => <div key={c} style={{width: 10, height: 10, borderRadius: 20, background: c}} />)}
        <div style={{marginLeft: 15, height: 22, borderRadius: 6, background: '#FFFFFF', flex: 1, color: '#9A9C93', fontSize: 11, padding: '4px 10px'}}>yourcompany.com</div>
      </div>
      <div style={{padding: compact ? 24 : 34}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: compact ? 17 : 22, fontWeight: 900, letterSpacing: '-.06em'}}>NORTHSTAR<span style={{color: '#86B936'}}>.</span></div>
          <div style={{display: 'flex', gap: 14, color: '#777970', fontSize: compact ? 10 : 13}}><span>Services</span><span>About</span><span>Contact</span></div>
        </div>
        <div style={{marginTop: compact ? 42 : 58, color: '#8A8C83', fontSize: compact ? 10 : 13, fontWeight: 800, letterSpacing: '.13em'}}>GROW WITH CONFIDENCE</div>
        <div style={{marginTop: 12, fontSize: compact ? 34 : 55, lineHeight: .98, fontWeight: 900, letterSpacing: '-.075em', color: '#171717'}}>Turn more visits<br/>into customers.</div>
        <div style={{marginTop: 18, width: '82%', fontSize: compact ? 12 : 16, lineHeight: 1.45, color: '#777970'}}>A clear offer, a focused message and one obvious next step.</div>
        <div style={{marginTop: 25, display: 'inline-flex', background: theme.colors.green, borderRadius: 7, padding: compact ? '12px 16px' : '16px 22px', fontSize: compact ? 11 : 14, fontWeight: 900}}>BOOK A STRATEGY CALL ↗</div>
        <div style={{marginTop: compact ? 32 : 43, display: 'flex', gap: 10}}>
          {[0,1,2].map((i) => <div key={i} style={{height: compact ? 7 : 10, borderRadius: 20, background: i === 0 ? theme.colors.green : '#ECEDE8', width: i === 0 ? '48%' : '24%'}} />)}
        </div>
      </div>
    </div>
  );
};

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: theme.colors.background, fontFamily: theme.fonts.heading}}>
      <Topline label="WEBSITE STRATEGY" count="01 / 04"/>
      <div style={{position: 'absolute', top: 245, left: 72, right: 72}}>
        <div style={{fontSize: 23, fontWeight: 800, color: '#777970', letterSpacing: '.12em', opacity: appear(f, 0)}}>YOUR WEBSITE HAS ONE JOB</div>
        <div style={{marginTop: 25, fontSize: 91, lineHeight: .91, fontWeight: 950, letterSpacing: '-.085em', color: theme.colors.ink, opacity: appear(f, 3), transform: `translateY(${rise(f, 3, 65)}px)`}}>
          TURN<br/>VISITS INTO<br/><span style={{background: theme.colors.green, padding: '0 12px'}}>LEADS.</span>
        </div>
      </div>
      <div style={{position: 'absolute', top: 900, left: 150}}>
        <BrowserWindow frame={f}/>
      </div>
      <div style={{position: 'absolute', right: 45, bottom: 180, padding: '23px 28px', background: theme.colors.ink, color: '#F7F7F2', borderRadius: 18, boxShadow: '0 18px 45px rgba(0,0,0,.18)', transform: `translateY(${rise(f, 18, 80)}px) rotate(3deg)`, opacity: appear(f, 18)}}>
        <div style={{fontSize: 15, color: '#AEB0A5', fontWeight: 700}}>THE REAL METRIC</div>
        <div style={{fontSize: 39, fontWeight: 900, letterSpacing: '-.06em'}}>More enquiries <span style={{color: theme.colors.green}}>↗</span></div>
      </div>
      <div style={{position: 'absolute', bottom: 74, left: 72, width: 150, height: 7, background: '#E1E2D9', borderRadius: 9}}><div style={{height: 7, width: `${Math.min(100, f / 75 * 100)}%`, background: theme.colors.green, borderRadius: 9}}/></div>
    </AbsoluteFill>
  );
};

const ComparisonScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: theme.colors.ink, fontFamily: theme.fonts.heading, color: theme.colors.background}}>
      <Topline label="THE DIFFERENCE" count="02 / 04" dark/>
      <div style={{position: 'absolute', top: 245, left: 72, right: 72}}>
        <div style={{fontSize: 78, lineHeight: .95, fontWeight: 950, letterSpacing: '-.08em', opacity: appear(f, 0), transform: `translateY(${rise(f,0,45)}px)`}}>LOOKS GOOD.<br/><span style={{color: theme.colors.green}}>DOES IT WORK?</span></div>
        <div style={{marginTop: 22, fontSize: 22, color: '#A5A79D'}}>A pretty page is not the same as a persuasive page.</div>
      </div>
      <div style={{position: 'absolute', top: 720, left: 58, width: 452, height: 650, borderRadius: 24, background: '#292A27', border: '1px solid #454640', padding: 24, opacity: appear(f, 7), transform: `translateY(${rise(f,7,75)}px)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', color: '#A5A79D', fontSize: 16, fontWeight: 800}}><span>BEFORE</span><span style={{color: '#F18A75'}}>×</span></div>
        <div style={{marginTop: 42, height: 165, borderRadius: 12, background: 'repeating-linear-gradient(135deg,#55564F 0 18px,#41423D 18px 36px)'}}/>
        <div style={{marginTop: 30, height: 25, width: '90%', background: '#777970', borderRadius: 5}}/>
        <div style={{marginTop: 12, height: 16, width: '65%', background: '#55564F', borderRadius: 5}}/>
        <div style={{marginTop: 30, display: 'flex', gap: 12}}><div style={{height: 76, flex: 1, background: '#41423D', borderRadius: 9}}/><div style={{height: 76, flex: 1, background: '#41423D', borderRadius: 9}}/></div>
        <div style={{marginTop: 28, height: 55, border: '2px solid #777970', borderRadius: 9}}/>
        <div style={{marginTop: 25, fontSize: 25, fontWeight: 900, color: '#F18A75'}}>Too many choices.</div>
        <div style={{marginTop: 8, color: '#A5A79D', fontSize: 17}}>Visitors don't know where to look.</div>
      </div>
      <div style={{position: 'absolute', top: 720, right: 58, width: 452, height: 650, borderRadius: 24, background: '#F7F7F2', color: theme.colors.ink, padding: 24, opacity: appear(f, 17), transform: `translateY(${rise(f,17,75)}px)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800}}><span>AFTER</span><span style={{color: '#6D9E27'}}>✓</span></div>
        <div style={{marginTop: 42, fontSize: 34, lineHeight: 1, fontWeight: 950, letterSpacing: '-.07em'}}>One clear<br/>promise.</div>
        <div style={{marginTop: 18, height: 12, width: '85%', background: '#D9DAD2', borderRadius: 5}}/>
        <div style={{marginTop: 9, height: 12, width: '60%', background: '#E7E8E1', borderRadius: 5}}/>
        <div style={{marginTop: 28, height: 105, borderRadius: 12, background: '#E8E9E2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 75, height: 75, borderRadius: 50, background: theme.colors.green}}/></div>
        <div style={{marginTop: 26, background: theme.colors.green, borderRadius: 8, padding: 17, textAlign: 'center', fontSize: 17, fontWeight: 900}}>GET A QUOTE ↗</div>
        <div style={{marginTop: 26, fontSize: 25, fontWeight: 900}}>One next step.</div>
        <div style={{marginTop: 8, color: '#777970', fontSize: 17}}>The action is obvious.</div>
      </div>
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontSize: 25, fontWeight: 900, letterSpacing: '.04em', color: theme.colors.green, opacity: appear(f, 27)}}>CLARITY CONVERTS ATTENTION INTO ACTION ↗</div>
    </AbsoluteFill>
  );
};

const FrameworkScene: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    {num: '01', title: 'RIGHT AUDIENCE', detail: 'Who is this for?', accent: '#DDEFC0'},
    {num: '02', title: 'CLEAR MESSAGE', detail: 'Why should they care?', accent: '#CBE69D'},
    {num: '03', title: 'ONE ACTION', detail: 'What should they do next?', accent: theme.colors.green},
  ];
  return (
    <AbsoluteFill style={{background: theme.colors.background, fontFamily: theme.fonts.heading}}>
      <Topline label="THE FRAMEWORK" count="03 / 04"/>
      <div style={{position: 'absolute', top: 250, left: 72, right: 72}}>
        <div style={{fontSize: 72, lineHeight: .96, fontWeight: 950, letterSpacing: '-.08em', opacity: appear(f, 0)}}>BUILD A PAGE<br/>THAT <span style={{color: '#80AC32'}}>GUIDES.</span></div>
        <div style={{fontSize: 22, color: '#777970', marginTop: 22}}>Three decisions. One clear path to conversion.</div>
      </div>
      <div style={{position: 'absolute', top: 720, left: 90, right: 90}}>
        {items.map((item, i) => (
          <React.Fragment key={item.num}>
            <div style={{height: 205, borderRadius: 22, background: '#FFFFFF', border: '2px solid #E4E5DC', boxShadow: '0 13px 0 rgba(23,23,23,.035)', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 26, opacity: appear(f, 5 + i * 12), transform: `translateX(${interpolate(f - (5 + i * 12), [0, 12], [i % 2 === 0 ? -90 : 90, 0], clamp)}px)`}}>
              <div style={{width: 90, height: 90, borderRadius: 20, background: item.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 950}}>{item.num}</div>
              <div><div style={{fontSize: 29, fontWeight: 950, letterSpacing: '-.05em'}}>{item.title}</div><div style={{marginTop: 9, color: '#777970', fontSize: 21}}>{item.detail}</div></div>
              <div style={{marginLeft: 'auto', fontSize: 38, fontWeight: 900}}>↗</div>
            </div>
            {i < 2 && <div style={{height: 54, marginLeft: 74, borderLeft: `4px solid ${theme.colors.greenDark}`, opacity: appear(f, 13 + i * 12)}}/>}
          </React.Fragment>
        ))}
      </div>
      <div style={{position: 'absolute', bottom: 100, left: 90, right: 90, display: 'flex', justifyContent: 'space-between', fontSize: 18, color: '#777970', fontWeight: 800, letterSpacing: '.08em', opacity: appear(f, 42)}}><span>ATTRACT</span><span>EXPLAIN</span><span>CONVERT</span></div>
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: theme.colors.green, fontFamily: theme.fonts.heading, color: theme.colors.ink}}>
      <div style={{position: 'absolute', top: 80, left: 72, fontSize: 20, fontWeight: 900, letterSpacing: '.1em', opacity: appear(f, 0)}}>B2B FIELD NOTES / TAKEAWAY</div>
      <div style={{position: 'absolute', top: 390, left: 72, right: 72, fontSize: 105, lineHeight: .9, fontWeight: 950, letterSpacing: '-.09em', opacity: appear(f, 2), transform: `translateY(${rise(f,2,60)}px)`}}>MAKE THE<br/>NEXT CLICK<br/><span style={{color: theme.colors.background}}>OBVIOUS.</span></div>
      <div style={{position: 'absolute', bottom: 310, left: 78, right: 78, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: appear(f, 15)}}>
        <div style={{fontSize: 23, fontWeight: 800}}>Follow for practical B2B growth ideas.</div>
        <div style={{width: 76, height: 76, borderRadius: 50, background: theme.colors.ink, color: theme.colors.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 900}}>↗</div>
      </div>
      <div style={{position: 'absolute', bottom: 90, left: 72, right: 72, height: 3, background: 'rgba(23,23,23,.2)'}}><div style={{height: 3, width: `${Math.min(100, f / 60 * 100)}%`, background: theme.colors.ink}}/></div>
    </AbsoluteFill>
  );
};

export const StylePreview: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={75}><HookScene/></Sequence>
    <Sequence from={75} durationInFrames={90}><ComparisonScene/></Sequence>
    <Sequence from={165} durationInFrames={75}><FrameworkScene/></Sequence>
    <Sequence from={240} durationInFrames={60}><EndScene/></Sequence>
  </AbsoluteFill>
);
