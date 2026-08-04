import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavHashLinkProps {
  to: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export function NavHashLink({ to, className, onClick, children }: NavHashLinkProps) {
  const location = useLocation();
  const hashIndex = to.indexOf('#');
  const pathname = hashIndex >= 0 ? to.slice(0, hashIndex) || '/' : to;
  const hash = hashIndex >= 0 ? to.slice(hashIndex + 1) : '';

  const handleClick = (e: React.MouseEvent) => {
    onClick?.();
    if (location.pathname === pathname && hash) {
      e.preventDefault();
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Link to={to} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
