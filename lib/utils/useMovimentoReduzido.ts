import { useSyncExternalStore } from 'react';

const CONSULTA = '(prefers-reduced-motion: reduce)';

function assinar(avisar: () => void) {
  const midia = window.matchMedia(CONSULTA);
  midia.addEventListener('change', avisar);

  return () => midia.removeEventListener('change', avisar);
}

/**
 * Se a pessoa pediu menos movimento no sistema. Responde `false` na hidratação, igual ao
 * servidor: o `useReducedMotion` do motion diverge do HTML e deixa o `opacity: 0` preso.
 */
export function useMovimentoReduzido() {
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(CONSULTA).matches,
    () => false
  );
}
