import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return <div className={`rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl ${className}`.trim()}>{children}</div>;
}
