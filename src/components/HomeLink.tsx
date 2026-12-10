import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
export default function HomeLink({ className, children }: { className?: string; children: ReactNode }) {
  const { pathname } = useLocation();
  return <Link to="/" className={className} onClick={e => { if (pathname === '/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }}>{children}</Link>;
}