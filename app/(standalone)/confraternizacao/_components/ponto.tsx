'use client';

import {
  createContext,
  use,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer
} from 'react';

import { CHAVE_PONTO } from '@/lib/data/confraternizacao';

type Origem = 'botao' | 'rolagem';

export type EstadoPonto =
  | { fase: 'aberto' }
  | { fase: 'batendo'; hora: Date; origem: Origem }
  | { fase: 'carimbado'; hora: Date; origem: Origem }
  | { fase: 'batido'; hora: Date; origem: Origem | 'salvo' };

type AcaoPonto =
  | { tipo: 'bater'; hora: Date; origem: Origem }
  | { tipo: 'carimbar' }
  | { tipo: 'concluir' }
  | { tipo: 'restaurar'; hora: Date };

const ABERTO: EstadoPonto = { fase: 'aberto' };

/**
 * O cartão só anda para a frente: aberto, batendo (o cartão sobe na fenda),
 * carimbado (a entrada leva o carimbo) e batido. Quem já bateu volta direto
 * ao batido. Ação fora de ordem não muda nada.
 */
export function transicaoPonto(estado: EstadoPonto, acao: AcaoPonto) {
  switch (acao.tipo) {
    case 'bater':
      if (estado.fase !== 'aberto') return estado;

      return {
        fase: 'batendo',
        hora: acao.hora,
        origem: acao.origem
      } satisfies EstadoPonto;
    case 'restaurar':
      if (estado.fase !== 'aberto') return estado;

      return {
        fase: 'batido',
        hora: acao.hora,
        origem: 'salvo'
      } satisfies EstadoPonto;
    case 'carimbar':
      if (estado.fase !== 'batendo') return estado;

      return { ...estado, fase: 'carimbado' } satisfies EstadoPonto;
    case 'concluir':
      if (estado.fase !== 'batendo' && estado.fase !== 'carimbado') {
        return estado;
      }

      return { ...estado, fase: 'batido' } satisfies EstadoPonto;
  }
}

function horaSalva() {
  try {
    const salvo = localStorage.getItem(CHAVE_PONTO);
    const hora = salvo === null ? null : new Date(salvo);

    return hora === null || Number.isNaN(hora.getTime()) ? null : hora;
  } catch {
    return null;
  }
}

function salvarHora(hora: Date) {
  try {
    localStorage.setItem(CHAVE_PONTO, hora.toISOString());
  } catch {
    return;
  }
}

type ContextoPonto = {
  estado: EstadoPonto;
  bater: (origem: Origem) => void;
  carimbar: () => void;
  concluir: () => void;
};

const Contexto = createContext<ContextoPonto | null>(null);

export function Ponto({
  className,
  children
}: {
  className: string;
  children: React.ReactNode;
}) {
  const [estado, despachar] = useReducer(transicaoPonto, ABERTO);

  useLayoutEffect(() => {
    const hora = horaSalva();

    if (hora !== null) despachar({ tipo: 'restaurar', hora });
  }, []);

  useEffect(() => {
    if (estado.fase === 'batendo') salvarHora(estado.hora);
  }, [estado]);

  const valor = useMemo(
    () => ({
      estado,
      bater: (origem: Origem) =>
        despachar({ tipo: 'bater', hora: new Date(), origem }),
      carimbar: () => despachar({ tipo: 'carimbar' }),
      concluir: () => despachar({ tipo: 'concluir' })
    }),
    [estado]
  );

  return (
    <Contexto value={valor}>
      <div className={className} data-fase={estado.fase}>
        {children}
      </div>
    </Contexto>
  );
}

export function usePonto() {
  const valor = use(Contexto);

  if (valor === null) throw new Error('usePonto fora de <Ponto>');

  return valor;
}
