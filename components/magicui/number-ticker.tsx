'use client';

import { ComponentPropsWithoutRef, useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

import { useInView, useMotionValue, useSpring } from 'motion/react';

interface NumberTickerProps extends ComponentPropsWithoutRef<'span'> {
  value: number;
  startValue?: number;
}

function formatar(numero: number) {
  return Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(
    numero
  );
}

export function NumberTicker({
  value,
  startValue = 0,
  className,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(startValue);

  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100
  });

  const isInView = useInView(ref, { once: true, margin: '0px' });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [motionValue, isInView, value]);

  useEffect(
    () =>
      springValue.on('change', (latest) => {
        if (ref.current) {
          ref.current.textContent = formatar(latest);
        }
      }),
    [springValue]
  );

  return (
    <span
      ref={ref}
      className={cn(
        'inline-block tabular-nums tracking-wider text-black dark:text-white',
        className
      )}
      {...props}>
      {formatar(value)}
    </span>
  );
}
