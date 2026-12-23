import { useId } from 'react';

import { cn } from '@/lib/utils';

const PASSO_PX = 20;

export function GridPattern({ className }: { className?: string }) {
  const id = useId();

  return (
    <svg
      aria-hidden='true'
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full fill-gray-400/30 stroke-slate-400/10',
        className
      )}>
      <defs>
        <pattern
          id={id}
          width={PASSO_PX}
          height={PASSO_PX}
          patternUnits='userSpaceOnUse'
          x={-1}
          y={-1}>
          <path
            d={`M.5 ${PASSO_PX}V.5H${PASSO_PX}`}
            fill='none'
            strokeDasharray='0'
          />
        </pattern>
      </defs>
      <rect width='100%' height='100%' strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}
