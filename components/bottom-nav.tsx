'use client';

import { Button } from '@ui-sdk/react/button';
import { Home, Mail, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <>
      <div className="inset-x-0 bottom-0 isolate z-[10] h-[100px] fixed">
        <div
          className="absolute inset-0 gradient-mask-b-0 blur-1px"
          style={{ backgroundColor: 'rgba(251, 247, 240, 0.05)' }}
        />
        <div
          className="absolute inset-0 gradient-mask-b-0 blur-2px"
          style={{ backgroundColor: 'rgba(251, 247, 240, 0.05)' }}
        />
        <div
          className="absolute inset-0 gradient-mask-b-0 blur-3px"
          style={{ backgroundColor: 'rgba(251, 247, 240, 0.05)' }}
        />
        <div
          className="absolute inset-0 gradient-mask-b-0 blur-6px"
          style={{ backgroundColor: 'rgba(251, 247, 240, 0.05)' }}
        />
        <div
          className="absolute inset-0 gradient-mask-b-0 blur-12px"
          style={{ backgroundColor: 'rgba(251, 247, 240, 0.05)' }}
        />
      </div>

      <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 drop-shadow-lg">
        <nav aria-label="Primary" className="flex items-center gap-3 px-3 py-2.5 bg-foreground/90 rounded-full backdrop-blur-sm">
          <NavItem href="/" icon={<Home className="w-4 h-4" />} text="Home" isActive={pathname === '/'} />
          <NavItem
            href="/about"
            icon={<User className="w-4 h-4" />}
            text="About"
            isActive={pathname === '/about'}
          />
          <NavItem
            href="mailto:benjaminvogt23@gmail.com"
            icon={<Mail className="w-4 h-4" />}
            text="Contact"
            isActive={false}
          />
        </nav>
      </div>
    </>
  );
}

function NavItem({
  href,
  icon,
  text,
  isActive = false,
}: {
  href: string;
  icon: ReactNode;
  text: string;
  isActive?: boolean;
}) {
  return (
    <Button
      render={<Link href={href} />}
      aria-current={isActive ? 'page' : undefined}
      className="flex items-center justify-center p-1.5 px-3 relative rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
    >
      {!isActive && (
        <div className="absolute inset-0 rounded-full bg-secondary/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      )}
      {isActive && <div className="absolute inset-0 bg-primary rounded-full" />}
      <span
        className={`flex items-center gap-2 z-10 transition-colors duration-200 ${
          isActive ? 'text-primary-foreground' : 'text-secondary'
        }`}
      >
        {icon}
        <span className="text-sm font-medium">{text}</span>
      </span>
    </Button>
  );
}
