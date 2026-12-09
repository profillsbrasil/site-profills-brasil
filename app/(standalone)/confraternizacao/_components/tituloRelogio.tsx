'use client';

import { useEffect, useRef } from 'react';

import { usePonto } from './ponto';
import { useInView } from 'motion/react';

/** Quem rola até "sem olhar o relógio" sem ter batido o ponto bate o ponto sozinho. */
export function TituloRelogio({ children }: { children: React.ReactNode }) {
  const { estado, bater } = usePonto();
  const ref = useRef<HTMLHeadingElement>(null);
  const visto = useInView(ref, { margin: '0px 0px -35% 0px' });

  useEffect(() => {
    if (visto && estado.fase === 'aberto') bater('rolagem');
  }, [visto, estado.fase, bater]);

  return <h2 ref={ref}>{children}</h2>;
}
