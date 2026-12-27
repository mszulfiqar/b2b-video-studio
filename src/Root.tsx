import React from 'react';
import {Composition} from 'remotion';
import {Video001} from '../projects/video-001/Video';

export const Root: React.FC = () => (
  <>
    <Composition
      id="Video001"
      component={Video001}
      durationInFrames={1115}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
