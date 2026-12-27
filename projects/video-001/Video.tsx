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
const CONTENT_X = 80;
const CONTENT_W = 860;
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

// The brief specifies a 250ms entrance, 24px rise, and 80ms stagger.
// At 30fps these are 7.5 frames and 2.4 frames respectively.
const entrance = (frame: number, order = 0): React.CSSProperties => {
  const delay = order * 2.4;
  const progress = interpolate(frame - delay, [0, 7.5], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.quad),
  });
  return {
    opacity: progress,
    transform: `translateY(${24 * (1 - progress)}px)`,
  };
};

const zone = (top: number, height: number): React.CSSProperties => ({
  position: 'absolute',
  left: CONTENT_X,
  top,
  width: CONTENT_W,
  height,
  boxSizing: 'border-box',
});

const label: React.CSSProperties = {
  fontFamily: theme.fonts.body,
  fontSize: 30,
  lineHeight: 1.35,
  fontWeight: 800,
  letterSpacing: '0.04em',
};

const headline: React.CSSProperties = {
  fontFamily: theme.fonts.heading,
  fontSize: 96,
  lineHeight: 1.05,
  fontWeight: 900,
  letterSpacing: '-0.075em',
  color: theme.colors.ink,
};

const body: React.CSSProperties = {
  fontFamily: theme.fonts.body,
  fontSize: 40,
  lineHeight: 1.4,
  fontWeight: 500,
  letterSpacing: '-0.035em',
  color: theme.colors.muted,
};

const cardTitle: React.CSSProperties = {
  fontFamily: theme.fonts.heading,
  fontSize: 56,
  lineHeight: 1.15,
  fontWeight: 900,
  letterSpacing: '-0.065em',
  color: theme.colors.ink,
};

const Header: React.FC<{section: string; number: string; frame: number}> = ({section, number, frame}) => (
  <div style={{...zone(220, 60), display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...entrance(frame, 0)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 18, height: 18, borderRadius: 4, background: theme.colors.green}} />
      <span style={{...label, color: theme.colors.ink}}>B2B FIELD NOTES</span>
      <span style={{...label, color: '#92948B'}}>/ {section}</span>
    </div>
    <span style={{...label, color: '#92948B'}}>{number} / 04</span>
  </div>
);

const Footer: React.FC<{text: string; frame: number; dark?: boolean}> = ({text, frame, dark = false}) => (
  <div style={{...zone(1420, 100), display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `2px solid ${dark ? '#454740' : '#E1E2D9'}`, color: dark ? theme.colors.background : theme.colors.ink, ...entrance(frame, 4)}}>
    <span style={{...label, letterSpacing: '0.01em'}}>{text}</span>
    <span style={{fontSize: 30, fontWeight: 900, color: theme.colors.green}}>↗</span>
  </div>
);

const BrowserVisual: React.FC<{frame: number}> = ({frame}) => (
  <div style={{...zone(840, 560), ...entrance(frame, 3)}}>
    <div style={{height: 560, width: '100%', overflow: 'hidden', borderRadius: 26, background: '#FFFFFF', border: '2px solid #E4E5DC', boxShadow: '0 22px 60px rgba(23,23,23,.10)'}}>
      <div style={{height: 64, background: '#ECEDE8', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 11}}>
        {['#F18A75', '#E9C45C', '#82C58A'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 20, background: c}} />)}
        <div style={{marginLeft: 14, height: 32, borderRadius: 8, background: '#FFFFFF', flex: 1, padding: '4px 16px', ...label, fontSize: 30, fontWeight: 500, color: '#92948B'}}>yourcompany.com</div>
      </div>
      <div style={{padding: '42px 48px', display: 'flex', gap: 30, height: 496, boxSizing: 'border-box'}}>
        <div style={{flex: 1}}>
          <div style={{...label, color: '#777970'}}>NORTHSTAR STUDIO</div>
          <div style={{...cardTitle, marginTop: 22}}>Make your next move count.</div>
          <div style={{...body, fontSize: 40, marginTop: 18}}>A focused message for the right customer.</div>
          <div style={{marginTop: 24, display: 'inline-flex', background: theme.colors.green, padding: '14px 22px', borderRadius: 9, ...label, color: theme.colors.ink}}>BOOK A CALL ↗</div>
        </div>
        <div style={{width: 250, borderRadius: 18, background: '#E8EDE0', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
          <div style={{width: 150, height: 220, borderRadius: 18, background: '#C6D9A6', transform: 'rotate(-8deg)'}} />
          <div style={{position: 'absolute', right: 18, bottom: 30, width: 110, height: 110, borderRadius: 18, background: theme.colors.green, border: '8px solid #FFFFFF'}} />
        </div>
      </div>
    </div>
  </div>
);

const ConfusionVisual: React.FC<{frame: number}> = ({frame}) => (
  <div style={{...zone(840, 560), display: 'flex', gap: 20, ...entrance(frame, 3)}}>
    <div style={{width: 420, height: 560, boxSizing: 'border-box', padding: 28, borderRadius: 24, background: '#242521', color: '#F7F7F2'}}>
      <div style={{...label, color: '#B7B9AE'}}>THE CONFUSING PAGE</div>
      <div style={{marginTop: 34, ...cardTitle, color: '#F7F7F2'}}>Too many paths.</div>
      <div style={{marginTop: 26, height: 110, borderRadius: 14, background: 'repeating-linear-gradient(135deg,#55564F 0 18px,#41423D 18px 36px)'}} />
      <div style={{marginTop: 26, height: 22, width: '90%', borderRadius: 6, background: '#777970'}} />
      <div style={{marginTop: 14, height: 22, width: '70%', borderRadius: 6, background: '#55564F'}} />
      <div style={{display: 'flex', gap: 12, marginTop: 28}}>
        {[0, 1, 2].map((n) => <div key={n} style={{flex: 1, height: 76, borderRadius: 10, background: '#41423D'}} />)}
      </div>
      <div style={{marginTop: 24, ...body, color: '#F18A75'}}>No clear next step.</div>
    </div>
    <div style={{width: 420, height: 560, boxSizing: 'border-box', padding: 28, borderRadius: 24, background: '#FFFFFF', border: '2px solid #E4E5DC'}}>
      <div style={{...label, color: '#777970'}}>THE FOCUSED PAGE</div>
      <div style={{marginTop: 34, ...cardTitle}}>One clear path.</div>
      <div style={{marginTop: 26, height: 110, borderRadius: 14, background: '#E8EDE0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 82, height: 82, borderRadius: 50, background: theme.colors.green}} />
      </div>
      <div style={{marginTop: 26, height: 22, width: '90%', borderRadius: 6, background: '#D9DAD2'}} />
      <div style={{marginTop: 14, height: 22, width: '70%', borderRadius: 6, background: '#E7E8E1'}} />
      <div style={{marginTop: 28, height: 76, borderRadius: 10, background: theme.colors.green, display: 'flex', alignItems: 'center', justifyContent: 'center', ...label}}>GET A QUOTE ↗</div>
      <div style={{marginTop: 24, ...body, color: theme.colors.ink}}>One obvious action.</div>
    </div>
  </div>
);

const FrameworkVisual: React.FC<{frame: number}> = ({frame}) => {
  const rows = [
    {n: '01', title: 'Right audience', desc: 'Speak to a real buyer.'},
    {n: '02', title: 'Clear message', desc: 'Show why it matters.'},
    {n: '03', title: 'One action', desc: 'Make the next step easy.'},
  ];
  return (
    <div style={{...zone(840, 560), display: 'flex', flexDirection: 'column', gap: 16}}>
      {rows.map((item, i) => (
        <div key={item.n} style={{height: 176, boxSizing: 'border-box', borderRadius: 20, background: '#FFFFFF', border: '2px solid #E4E5DC', display: 'flex', alignItems: 'center', gap: 24, padding: '20px 28px', ...entrance(frame, 3 + i * 0.8)}}>
          <div style={{width: 100, height: 100, flexShrink: 0, borderRadius: 18, background: i === 2 ? theme.colors.green : '#E8EDE0', display: 'flex', alignItems: 'center', justifyContent: 'center', ...label}}>{item.n}</div>
          <div style={{minWidth: 0}}>
            <div style={cardTitle}>{item.title}</div>
            <div style={{...body, marginTop: 4}}>{item.desc}</div>
          </div>
          <div style={{marginLeft: 'auto', fontSize: 40, fontWeight: 900, color: theme.colors.green}}>↗</div>
        </div>
      ))}
    </div>
  );
};

const ResultVisual: React.FC<{frame: number}> = ({frame}) => (
  <div style={{...zone(840, 560), ...entrance(frame, 3)}}>
    <div style={{height: 560, borderRadius: 26, background: theme.colors.ink, padding: 36, boxSizing: 'border-box', color: theme.colors.background, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{...label, color: '#B7B9AE'}}>THE CUSTOMER JOURNEY</span>
        <span style={{...label, color: theme.colors.green}}>01 → 03</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14}}>
        {[
          {n: '01', title: 'VISIT', desc: 'They arrive.'},
          {n: '02', title: 'TRUST', desc: 'They understand.'},
          {n: '03', title: 'ENQUIRE', desc: 'They take action.'},
        ].map((item, i) => (
          <React.Fragment key={item.n}>
            <div style={{width: 220, minHeight: 210, borderRadius: 18, background: i === 2 ? theme.colors.green : '#30312C', color: i === 2 ? theme.colors.ink : theme.colors.background, padding: 18, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              <span style={{...label, color: i === 2 ? theme.colors.ink : '#B7B9AE'}}>{item.n}</span>
              <div style={{...cardTitle, color: i === 2 ? theme.colors.ink : theme.colors.background}}>{item.title}</div>
              <span style={{...label, letterSpacing: 0}}>{item.desc}</span>
            </div>
            {i < 2 && <span style={{fontSize: 36, color: theme.colors.green, fontWeight: 900}}>→</span>}
          </React.Fragment>
        ))}
      </div>
      <div style={{height: 12, borderRadius: 20, background: '#454740', overflow: 'hidden'}}>
        <div style={{width: '100%', height: '100%', background: theme.colors.green}} />
      </div>
    </div>
  </div>
);

type SceneProps = {frame: number};

const Scene: React.FC<{
  section: string;
  number: string;
  title: React.ReactNode;
  support: string;
  footer: string;
  dark?: boolean;
  visual: React.FC<SceneProps>;
}> = ({section, number, title, support, footer, dark = false, visual: Visual}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{width: W, height: 1920, background: dark ? '#171815' : theme.colors.background, color: dark ? theme.colors.background : theme.colors.ink, fontFamily: theme.fonts.body}}>
      <Header section={section} number={number} frame={frame} />
      <div style={{...zone(320, 320), ...headline, color: dark ? theme.colors.background : theme.colors.ink, ...entrance(frame, 1)}}>{title}</div>
      <div style={{...zone(680, 120), ...body, color: dark ? '#B7B9AE' : theme.colors.muted, ...entrance(frame, 2)}}>{support}</div>
      <Visual frame={frame} />
      <Footer text={footer} frame={frame} dark={dark} />
    </AbsoluteFill>
  );
};

const HookScene: React.FC = () => (
  <Scene
    section="WEBSITE STRATEGY"
    number="01"
    title={<>YOUR SITE<br/>GETS VISITS.</>}
    support="But visits alone do not grow a business."
    footer="A website should create enquiries."
    visual={BrowserVisual}
  />
);

const ProblemScene: React.FC = () => (
  <Scene
    section="THE PROBLEM"
    number="02"
    title={<>CONFUSION<br/>COSTS LEADS.</>}
    support="When every option competes, nobody knows what to do."
    footer="Clarity beats clutter."
    dark
    visual={ConfusionVisual}
  />
);

const FrameworkScene: React.FC = () => (
  <Scene
    section="THE FRAMEWORK"
    number="03"
    title={<>GIVE PEOPLE<br/>A CLEAR PATH.</>}
    support="Build the page around three simple decisions."
    footer="Audience. Message. Action."
    visual={FrameworkVisual}
  />
);

const EndScene: React.FC = () => (
  <Scene
    section="THE RESULT"
    number="04"
    title={<>TURN VISITS<br/>INTO LEADS.</>}
    support="Make the next step easy to see and easy to take."
    footer="Follow for practical B2B growth ideas."
    dark
    visual={ResultVisual}
  />
);

export const StylePreview: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={75}><HookScene /></Sequence>
    <Sequence from={75} durationInFrames={75}><ProblemScene /></Sequence>
    <Sequence from={150} durationInFrames={75}><FrameworkScene /></Sequence>
    <Sequence from={225} durationInFrames={75}><EndScene /></Sequence>
  </AbsoluteFill>
);
