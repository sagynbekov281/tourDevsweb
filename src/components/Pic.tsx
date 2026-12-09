import { useState, type ReactNode } from 'react';
// Tries each candidate URL in order (admin-uploaded URL first, then /public files); shows `fallback` if none loads.
export default function Pic({ srcs, alt = '', className, fallback }: { srcs: (string | undefined)[]; alt?: string; className?: string; fallback?: ReactNode }) {
  const list = srcs.filter(Boolean) as string[];
  const [i, setI] = useState(0);
  if (i >= list.length) return <>{fallback}</>;
  return <img key={list[i]} src={list[i]} alt={alt} className={className} onError={() => setI(n => n + 1)} decoding="async" />;
}
