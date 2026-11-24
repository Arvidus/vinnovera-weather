import React from 'react';
import { render } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

it('renders without crashing', () => {
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
  const { unmount } = render(<App />);
  unmount();
  vi.unstubAllGlobals();
});
