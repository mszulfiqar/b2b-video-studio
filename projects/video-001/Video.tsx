import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {AnimatedText} from '../../src/components/AnimatedText';
import {AccentPill} from '../../src/components/AccentPill';
import {theme} from '../../src/styles/theme';

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cardY = interpolate(frame, [0, 24], [70, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.background,
        padding: '150px 82px',
        justifyContent: 'space-between',
        fontFamily: theme.fonts.body,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <AccentPill> B2B GROWTH NOTES </AccentPill>
        <div style={{fontSize: 20, color: theme.colors.muted, fontWeight: 650}}>01 / 03</div>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 34}}>
        <AnimatedText fontSize={104} startFrame={4}>
          Good marketing
          <br />
          starts with the
          <br />
          <span style={{backgroundColor: theme.colors.green, padding: '0 12px'}}>right message.</span>
        </AnimatedText>
        <div
          style={{
            width: 650,
            fontSize: 30,
            lineHeight: 1.35,
            color: theme.colors.muted,
            transform: `translateY(${cardY}px)`,
            opacity: interpolate(frame, [12, 28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          A short-form educational video style preview. Replace this copy with the approved script for your first video.
        </div>
      </div>

      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 48, height: 6, borderRadius: 10, backgroundColor: theme.colors.green}} />
        <div style={{fontSize: 19, color: theme.colors.muted, fontWeight: 600}}>B2B VIDEO STUDIO</div>
      </div>
    </AbsoluteFill>
  );
};

const CardsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = (delay: number) => interpolate(frame - delay, [0, 20], [90, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fade = (delay: number) => interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cards = [
    {title: 'RIGHT AUDIENCE', detail: 'Know who needs your offer.', tag: '01'},
    {title: 'CLEAR MESSAGE', detail: 'Explain the value quickly.', tag: '02'},
    {title: 'NEXT ACTION', detail: 'Make the next step obvious.', tag: '03'},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: theme.colors.background, padding: '145px 76px', justifyContent: 'center', gap: 34}}>
      <div style={{fontSize: 23, color: theme.colors.muted, fontWeight: 700, letterSpacing: '0.08em'}}>THE THREE BUILDING BLOCKS</div>
      {cards.map((card, index) => (
        <div
          key={card.tag}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            backgroundColor: theme.colors.surface,
            border: `2px solid ${theme.colors.line}`,
            borderRadius: 28,
            padding: '34px 30px',
            boxShadow: '0 14px 0 rgba(20, 20, 20, 0.035)',
            opacity: fade(5 + index * 9),
            transform: `translateY(${rise(5 + index * 9)}px)`,
          }}
        >
          <div style={{width: 62, height: 62, borderRadius: 18, backgroundColor: theme.colors.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800}}>{card.tag}</div>
          <div>
            <div style={{fontSize: 29, fontWeight: 850, letterSpacing: '-0.04em', color: theme.colors.ink}}>{card.title}</div>
            <div style={{fontSize: 22, marginTop: 8, color: theme.colors.muted}}>{card.detail}</div>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: theme.colors.ink, padding: '150px 82px', justifyContent: 'center', gap: 38}}>
    <AnimatedText color={theme.colors.background} fontSize={100} startFrame={0}>
      Make every
      <br />
      second count.
    </AnimatedText>
    <div style={{fontSize: 28, color: '#C6C8BE', lineHeight: 1.4, maxWidth: 720}}>
      A reusable motion design system for clear, useful B2B content.
    </div>
    <div style={{alignSelf: 'flex-start', marginTop: 12}}>
      <AccentPill>FOLLOW FOR MORE</AccentPill>
    </div>
  </AbsoluteFill>
);

export const StylePreview: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={105}>
      <IntroScene />
    </Sequence>
    <Sequence from={105} durationInFrames={105}>
      <CardsScene />
    </Sequence>
    <Sequence from={210} durationInFrames={90}>
      <EndScene />
    </Sequence>
  </AbsoluteFill>
);
