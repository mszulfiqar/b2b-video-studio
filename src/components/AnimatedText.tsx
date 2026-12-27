import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../styles/theme';

type AnimatedTextProps = {
  children: React.ReactNode;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  align?: React.CSSProperties['textAlign'];
  weight?: number;
  maxWidth?: number | string;
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  children,
  startFrame = 0,
  fontSize = 88,
  color = theme.colors.ink,
  align = 'left',
  weight = 800,
  maxWidth = 900,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 18, stiffness: 120, mass: 0.8},
  });
  const opacity = interpolate(frame - startFrame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        maxWidth,
        color,
        fontFamily: theme.fonts.heading,
        fontSize,
        fontWeight: weight,
        lineHeight: 0.98,
        letterSpacing: '-0.065em',
        textAlign: align,
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [38, 0])}px)`,
      }}
    >
      {children}
    </div>
  );
};
