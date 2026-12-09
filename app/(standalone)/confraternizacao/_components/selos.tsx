'use client';

import { useLayoutEffect, useRef } from 'react';

import styles from './confraternizacao.module.css';
import {
  bateCarimbo,
  diaDoCarimbo,
  horaDoCarimbo,
  useEntradaNaVista
} from './gestos';
import { usePonto } from './ponto';
import { useReducedMotion } from 'motion/react';

/** Carimbo de quem pode ir: bate uma vez quando entra na tela. */
export function SeloEquipe({
  topo,
  titulo,
  detalhe
}: {
  topo: string;
  titulo: readonly string[];
  detalhe: string;
}) {
  const { ref, espera, entrou } = useEntradaNaVista<HTMLDivElement>({
    amount: 0.35
  });

  useLayoutEffect(() => {
    if (entrou && ref.current) bateCarimbo(ref.current, 0, 1.8, 340);
  }, [entrou, ref]);

  return (
    <div
      ref={ref}
      className={`${styles.seloSo} ${styles.seloEquipe}`}
      style={espera ? { opacity: 0 } : undefined}
      aria-hidden='true'>
      <span className={styles.seloTopo}>{topo}</span>
      {titulo.map((linha, i) => (
        <span key={linha}>
          {i > 0 && <br />}
          {linha}
        </span>
      ))}
      <small>
        <span>{detalhe}</span>
      </small>
    </div>
  );
}

/** Carimbo da seção "sem olhar o relógio". Bate quando o ponto bate sozinho. */
export function SeloPonto() {
  const { estado } = usePonto();
  const reduzir = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const bateu = useRef(false);

  useLayoutEffect(() => {
    if (
      bateu.current ||
      reduzir ||
      ref.current === null ||
      (estado.fase !== 'carimbado' && estado.fase !== 'batido') ||
      estado.origem !== 'rolagem'
    ) {
      return;
    }

    bateu.current = true;
    bateCarimbo(ref.current, 0, 1.8, 340);
  }, [estado, reduzir]);

  return (
    <div
      ref={ref}
      className={`${styles.seloSo} ${styles.seloPonto}`}
      aria-hidden='true'>
      Ponto batido
      <small>
        {estado.fase === 'aberto'
          ? null
          : `${diaDoCarimbo(estado.hora)} · ${horaDoCarimbo(estado.hora)}`}
      </small>
    </div>
  );
}

const PINCELADAS = [
  {
    d: 'M18 18 C 40 48, 62 86, 84 116',
    largura: 15,
    corte: 'inset(0 100% 0 0)'
  },
  {
    d: 'M86 16 C 64 46, 40 86, 16 118',
    largura: 11,
    corte: 'inset(0 0 0 100%)'
  },
  {
    d: 'M106 14 C 104 50, 106 84, 104 118',
    largura: 13,
    corte: 'inset(0 0 100% 0)'
  },
  {
    d: 'M136 16 C 138 52, 134 86, 137 118',
    largura: 12,
    corte: 'inset(0 0 100% 0)'
  },
  {
    d: 'M168 14 C 166 48, 169 88, 166 118',
    largura: 13,
    corte: 'inset(0 0 100% 0)'
  },
  { d: 'M8 66 C 70 60, 130 70, 194 62', largura: 5, corte: 'inset(0 100% 0 0)' }
];

/** O XIII pintado traço a traço quando entra na tela. */
export function SeloTreze() {
  const { ref, espera, entrou } = useEntradaNaVista<SVGSVGElement>({
    amount: 0.35
  });

  useLayoutEffect(() => {
    if (!entrou || ref.current === null) return;

    ref.current.querySelectorAll('path').forEach((pincelada, i) => {
      pincelada.animate(
        [{ clipPath: PINCELADAS[i]?.corte }, { clipPath: 'inset(0 0 0 0)' }],
        {
          duration: 300,
          delay: i * 140,
          easing: 'cubic-bezier(.3,.1,.3,1)',
          fill: 'backwards'
        }
      );
    });
    ref.current
      .querySelector('text')
      ?.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 400,
        delay: 900,
        fill: 'backwards'
      });
  }, [entrou, ref]);

  return (
    <svg
      ref={ref}
      className={styles.selo13}
      viewBox='0 0 200 150'
      aria-hidden='true'
      fill='none'
      strokeLinecap='round'
      strokeLinejoin='round'>
      {PINCELADAS.map((p, i) => (
        <path
          key={p.d}
          d={p.d}
          strokeWidth={p.largura}
          opacity={i === 5 ? 0.9 : undefined}
          style={espera ? { clipPath: p.corte } : undefined}
        />
      ))}
      <text
        x='100'
        y='146'
        textAnchor='middle'
        stroke='none'
        fontWeight='800'
        fontSize='26'
        letterSpacing='6'
        style={espera ? { opacity: 0 } : undefined}>
        ANOS
      </text>
    </svg>
  );
}
