import React from 'react';

export const parameters = {
  backgrounds: {
    default: 'light',
    values: [
      { name: 'light', value: '#ffffff' },
      { name: 'surface', value: '#f5f5f5' },
      { name: 'dark', value: '#1f1f1f' },
    ],
  },
  layout: 'centered',
};

export const decorators = [
  (Story) => (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 14px; -webkit-font-smoothing: antialiased; }
      `}</style>
      <div style={{ padding: '32px' }}>
        <Story />
      </div>
    </>
  ),
];
