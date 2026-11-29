'use client';

import { Toggle, ToggleIcon } from '@ui-sdk/react/toggle';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // Server and first client render stay unpressed. next-themes sets the
  // system class before hydration, so reading it here would mismatch.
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
      className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-input bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:size-4"
    >
      <ToggleIcon>{isDark ? <Sun /> : <Moon />}</ToggleIcon>
    </Toggle>
  );
}
