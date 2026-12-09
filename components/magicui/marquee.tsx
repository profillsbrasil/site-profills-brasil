import { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Optional CSS class name to apply custom styles
   */
  className?: string;
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean;
  /**
   * Content to be displayed in the marquee
   */
  children: React.ReactNode;
}

export function Marquee({
  className,
  reverse = false,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        'group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]',
        'flex-row',
        className
      )}>
      {Array(4)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={cn(
              'flex shrink-0 justify-around [gap:var(--gap)]',
              'animate-marquee flex-row group-hover:[animation-play-state:paused]',
              reverse && '[animation-direction:reverse]'
            )}>
            {children}
          </div>
        ))}
    </div>
  );
}
