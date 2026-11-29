'use client';

import '@/components/agent';
import { Toggle, ToggleIcon } from '@ui-sdk/react/toggle';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <Toggle
      aria-label="Color theme"
      pressed={isDark}
      onPressedChange={(pressed) => setTheme(pressed ? 'dark' : 'light')}
      className="fixed right-3 top-3 z-50 inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-background/80 text-foreground shadow-sm backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5"
    >
      <ToggleIcon>{isDark ? <Sun /> : <Moon />}</ToggleIcon>
    </Toggle>
  );
}
