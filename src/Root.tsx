import React from 'react';
import {Composition} from 'remotion';
import {StylePreview} from '../projects/video-001/Video';

export const Root: React.FC = () => (
  <>
    <Composition
      id="StylePreview"
      component={StylePreview}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
