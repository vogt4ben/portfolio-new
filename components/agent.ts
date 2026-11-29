'use client';

import { createAgent } from '@ui-sdk/react/agent';

if (typeof window !== 'undefined') {
  createAgent({
    allow: ({ component, label, action }) =>
      component === 'toggle' && label === 'Color theme' && action === 'setPressed',
  });
}
