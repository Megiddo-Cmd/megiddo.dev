import type { HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div' | 'section';
  tone?: 'default' | 'bright' | 'quiet';
}

export function GlassCard({ as: Tag = 'article', tone = 'default', className = '', children, ...props }: GlassCardProps) {
  return (
    <Tag className={`glass-card glass-card--${tone} ${className}`.trim()} {...props}>
      <span className="glass-card__sheen" aria-hidden="true" />
      <div className="glass-card__content">{children}</div>
    </Tag>
  );
}
