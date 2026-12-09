import { useLayoutEffect, useRef, useState } from 'react';

import {
  type UseInViewOptions,
  useInView,
  useReducedMotion
} from 'motion/react';

const DIAS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

const MESES = [
  'JAN',
  'FEV',
  'MAR',
  'ABR',
  'MAI',
  'JUN',
  'JUL',
  'AGO',
  'SET',
  'OUT',
  'NOV',
  'DEZ'
];

export function dois(n: number) {
  return String(n).padStart(2, '0');
}

export function diaDoCarimbo(hora: Date) {
  return `${DIAS[hora.getDay()]} ${dois(hora.getDate())} ${MESES[hora.getMonth()]}`;
}

export function horaDoCarimbo(hora: Date) {
  return `${dois(hora.getHours())}:${dois(hora.getMinutes())}`;
}

function abaixoDaDobra(el: Element) {
  return el.getBoundingClientRect().top > innerHeight * 0.9;
}

/** O carimbo desce acelerando, esmaga um pouco e assenta. */
export function bateCarimbo(
  el: Element,
  giro: number,
  escala: number,
  duracao: number
) {
  const r = `rotate(${giro}deg) `;

  return el.animate(
    [
      { opacity: 0, transform: `${r}scale(${escala})` },
      { opacity: 1, transform: `${r}scale(.92)`, offset: 0.62 },
      { opacity: 1, transform: `${r}scale(1.03)`, offset: 0.82 },
      { opacity: 1, transform: `${r}scale(1)` }
    ],
    { duration: duracao, easing: 'cubic-bezier(.55,0,.75,.2)' }
  );
}

/**
 * Elemento que começa abaixo da dobra espera escondido e entra uma vez ao
 * aparecer. Acima da dobra, ou com movimento reduzido, fica parado à vista.
 */
export function useEntradaNaVista<T extends Element>(opcoes: UseInViewOptions) {
  const ref = useRef<T>(null);
  const reduzir = useReducedMotion();
  const [abaixo, setAbaixo] = useState(false);
  const vista = useInView(ref, { ...opcoes, once: true });

  useLayoutEffect(() => {
    if (!reduzir && ref.current && abaixoDaDobra(ref.current)) setAbaixo(true);
  }, [reduzir]);

  return { ref, espera: abaixo && !vista, entrou: abaixo && vista };
}
