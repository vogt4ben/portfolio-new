'use client';

import '@/components/agent';
import { Container } from '@/components/container';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';
import { Button } from '@ui-sdk/react/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
] as const;

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <Container className="grid grid-cols-[1fr_auto] items-center gap-x-3 py-3 md:h-16 md:grid-cols-[auto_1fr_auto] md:py-0">
        <Button
          render={<Link href="/" />}
          className={cn(
            'justify-self-start rounded-sm font-serif text-lg tracking-tight text-foreground',
            focusRing
          )}
        >
          Ben Vogt
        </Button>
        <nav aria-label="Primary" className="col-span-2 row-start-2 mt-2 md:col-span-1 md:col-start-2 md:row-start-1 md:mt-0 md:justify-self-end">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Button
                    render={<Link href={link.href} />}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'inline-flex cursor-pointer rounded-md px-2.5 py-1.5 text-sm transition-colors',
                      focusRing,
                      isActive
                        ? 'bg-secondary text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {link.label}
                  </Button>
                </li>
              );
            })}
            <li>
              <Button
                render={<a href="mailto:benjaminvogt23@gmail.com" />}
                className={cn(
                  'inline-flex cursor-pointer rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground',
                  focusRing
                )}
              >
                Contact
              </Button>
            </li>
          </ul>
        </nav>
        <div className="col-start-2 row-start-1 md:col-start-3">
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
