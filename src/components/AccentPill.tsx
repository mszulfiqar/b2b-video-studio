import React from 'react';
import {theme} from '../styles/theme';

export const AccentPill: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '12px 20px',
      borderRadius: 999,
      backgroundColor: theme.colors.green,
      color: theme.colors.ink,
      fontFamily: theme.fonts.body,
      fontSize: 22,
      fontWeight: 750,
      letterSpacing: '-0.03em',
    }}
  >
    {children}
  </div>
);
