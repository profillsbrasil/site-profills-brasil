'use client';

import {
  type KeyboardEvent,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useReducer,
  useRef,
  useState
} from 'react';

import { usePathname } from 'next/navigation';

import type { IdMenu } from '@/components/layout/navegacao';

import { flushSync } from 'react-dom';

/**
 * Intenção de hover: o menu abre no primeiro movimento sobre o gatilho e,
 * com a gaveta aberta, outro gatilho assume na hora. A exceção é o ponteiro
 * que desce a caminho da gaveta: a troca fica retida e só acontece se ele
 * parar PARADO_MS sobre o outro gatilho.
 */
export const PARADO_MS = 50;
export const FECHA_MS = 150;

/** O clique que chega logo depois de o hover abrir é o mesmo gesto: não fecha. */
export const CLIQUE_IGNORA_MS = 350;

/** A placa compacta acima de ENTRA_COMPACTA_PX e só volta em SAI_COMPACTA_PX ou menos. */
export const ENTRA_COMPACTA_PX = 24;
export const SAI_COMPACTA_PX = 4;

interface Ponto {
  readonly x: number;
  readonly y: number;
}

interface PontoNoTempo extends Ponto {
  readonly t: number;
}

/** Outro gatilho sob o ponteiro que segue para a gaveta, desde o último movimento. */
interface TrocaRetida {
  readonly menu: IdMenu;
  readonly desde: number;
}

interface GavetaAberta {
  readonly menu: IdMenu;
  readonly anterior: IdMenu | null;
  readonly abertaEm: number;
}

export type EstadoPlaca =
  | {
      readonly fase: 'fechada';
      readonly devolverFocoA: IdMenu | null;
      /**
       * Fechado por clique ou Esc com o ponteiro talvez em cima: o hover só
       * volta a armar esse menu depois de o ponteiro sair do gatilho.
       */
      readonly dispensado: IdMenu | null;
    }
  | (GavetaAberta & {
      readonly fase: 'aberta';
      readonly retida: TrocaRetida | null;
    })
  | (GavetaAberta & { readonly fase: 'fechando' });

/**
 * Eventos do ponteiro na zona da navbar (placa, ponte e gaveta). `real` é
 * falso quando o evento repete as coordenadas do último pointermove: veio de
 * layout, não da mão, e não abre, não troca nem retém.
 */
export type EventoPlaca =
  | {
      readonly tipo: 'ponteiro-entrou' | 'ponteiro-moveu';
      readonly menu: IdMenu;
      readonly agora: number;
      readonly real: boolean;
      /** O ponteiro desce a caminho da gaveta (ver rumoAGaveta). */
      readonly rumoAGaveta: boolean;
    }
  | {
      readonly tipo: 'ponteiro-fora-de-gatilho';
      /** Na gaveta (ponte incluída), no fundo da placa ou sobre outro item dela (logo, links, Monte a sua). */
      readonly onde: 'gaveta' | 'fundo' | 'outro-item';
      readonly real: boolean;
    }
  | { readonly tipo: 'ponteiro-entrou-na-zona' }
  | { readonly tipo: 'ponteiro-saiu-da-zona' }
  | { readonly tipo: 'clique'; readonly menu: IdMenu; readonly agora: number }
  | {
      readonly tipo: 'teclado-abriu';
      readonly menu: IdMenu;
      readonly agora: number;
    }
  | { readonly tipo: 'esc' }
  | { readonly tipo: 'fora' }
  | { readonly tipo: 'navegou' }
  | { readonly tipo: 'venceu-retida'; readonly agora: number }
  | { readonly tipo: 'venceu-fecha' };

export const PLACA_INICIAL: EstadoPlaca = {
  fase: 'fechada',
  devolverFocoA: null,
  dispensado: null
};

export function menuVisivel(estado: EstadoPlaca) {
  return estado.fase === 'aberta' || estado.fase === 'fechando'
    ? estado.menu
    : null;
}

function abrir(estado: EstadoPlaca, menu: IdMenu, agora: number) {
  if (estado.fase !== 'aberta' && estado.fase !== 'fechando') {
    const primeira: EstadoPlaca = {
      fase: 'aberta',
      menu,
      anterior: null,
      abertaEm: agora,
      retida: null
    };

    return primeira;
  }

  const aberta: EstadoPlaca =
    estado.menu === menu
      ? {
          fase: 'aberta',
          menu,
          anterior: estado.anterior,
          abertaEm: estado.abertaEm,
          retida: null
        }
      : {
          fase: 'aberta',
          menu,
          anterior: estado.menu,
          abertaEm: agora,
          retida: null
        };

  return aberta;
}

/**
 * Transição pura. Timer atrasado ou repetido devolve o mesmo estado:
 * venceu-retida só age numa troca retida parada há PARADO_MS e venceu-fecha
 * só em fechando.
 */
export function reduzirPlaca(estado: EstadoPlaca, evento: EventoPlaca) {
  switch (evento.tipo) {
    case 'ponteiro-entrou':
    case 'ponteiro-moveu': {
      if (!evento.real) return estado;

      if (
        estado.fase === 'fechada' &&
        evento.tipo === 'ponteiro-moveu' &&
        estado.dispensado === evento.menu
      ) {
        return estado;
      }

      if (estado.fase === 'fechada') {
        return abrir(estado, evento.menu, evento.agora);
      }

      if (estado.menu === evento.menu) {
        return estado.fase === 'aberta' && estado.retida === null
          ? estado
          : abrir(estado, evento.menu, evento.agora);
      }

      return evento.rumoAGaveta
        ? ({
            fase: 'aberta',
            menu: estado.menu,
            anterior: estado.anterior,
            abertaEm: estado.abertaEm,
            retida: { menu: evento.menu, desde: evento.agora }
          } satisfies EstadoPlaca)
        : abrir(estado, evento.menu, evento.agora);
    }

    case 'ponteiro-fora-de-gatilho':
      if (!evento.real) return estado;

      if (estado.fase === 'fechada') {
        return estado.dispensado === null ? estado : PLACA_INICIAL;
      }

      if (estado.fase === 'fechando') {
        return evento.onde === 'gaveta'
          ? ({ ...estado, fase: 'aberta', retida: null } satisfies EstadoPlaca)
          : estado;
      }

      if (estado.fase !== 'aberta') return estado;

      if (evento.onde === 'outro-item') {
        return {
          fase: 'fechando',
          menu: estado.menu,
          anterior: estado.anterior,
          abertaEm: estado.abertaEm
        } satisfies EstadoPlaca;
      }

      return estado.retida === null
        ? estado
        : ({ ...estado, retida: null } satisfies EstadoPlaca);

    case 'ponteiro-entrou-na-zona':
      return estado.fase === 'fechando'
        ? ({ ...estado, fase: 'aberta', retida: null } satisfies EstadoPlaca)
        : estado;

    case 'ponteiro-saiu-da-zona':
      if (estado.fase === 'fechada') {
        return estado.dispensado === null ? estado : PLACA_INICIAL;
      }

      return estado.fase === 'aberta'
        ? ({
            fase: 'fechando',
            menu: estado.menu,
            anterior: estado.anterior,
            abertaEm: estado.abertaEm
          } satisfies EstadoPlaca)
        : estado;

    case 'clique': {
      const visivel = menuVisivel(estado);

      if (
        visivel === evento.menu &&
        (estado.fase === 'aberta' || estado.fase === 'fechando') &&
        evento.agora - estado.abertaEm > CLIQUE_IGNORA_MS
      ) {
        return {
          fase: 'fechada',
          devolverFocoA: null,
          dispensado: evento.menu
        } satisfies EstadoPlaca;
      }

      return abrir(estado, evento.menu, evento.agora);
    }

    case 'teclado-abriu':
      return abrir(estado, evento.menu, evento.agora);

    case 'esc': {
      const visivel = menuVisivel(estado);

      return visivel === null
        ? estado
        : ({
            fase: 'fechada',
            devolverFocoA: visivel,
            dispensado: visivel
          } satisfies EstadoPlaca);
    }

    case 'fora':
    case 'navegou':
      return estado.fase === 'fechada' &&
        estado.devolverFocoA === null &&
        estado.dispensado === null
        ? estado
        : PLACA_INICIAL;

    case 'venceu-retida':
      return estado.fase === 'aberta' &&
        estado.retida !== null &&
        evento.agora - estado.retida.desde >= PARADO_MS
        ? abrir(estado, estado.retida.menu, evento.agora)
        : estado;

    case 'venceu-fecha':
      return estado.fase === 'fechando' ? PLACA_INICIAL : estado;
  }
}

/**
 * Quem anda pela barra deriva até 6 px de um gatilho ao vizinho, 0,06 px por
 * px de lado; a reta mais deitada do centro de um gatilho a um link, cartão
 * ou foto do painel desce 0,116. A inclinação mínima fica entre as duas,
 * medida no recuo: em menos caminho o tremor de 1 px pesa mais que a descida.
 * A folga cobre esse tremor nas duas pontas da medida.
 */
export const RUMO_INCLINACAO = 0.1;
export const RUMO_RECUO_PX = 56;
export const RUMO_FOLGA_PX = 2;

/** Teto do rastro: tremer sem parar num raio menor que o recuo não o faz crescer. */
export const RASTRO_MAX = 256;

/** Subir e depois descer isto dentro do rastro é uma virada, não tremor. */
export const RUMO_VIRADA_PX = 3;

/**
 * O rastro do gesto: do ponto mais recente a RUMO_RECUO_PX ou mais do atual
 * até o atual, com no máximo RASTRO_MAX pontos. Depois de PARADO_MS sem
 * mover, recomeça no ponto de repouso. Um ponto só é o ponteiro chegando, e
 * quem chega não está a caminho da gaveta.
 */
export function estenderRastro(
  rastro: readonly PontoNoTempo[],
  ponto: PontoNoTempo
) {
  const ultimo = rastro.at(-1);

  const parado = ultimo !== undefined && ponto.t - ultimo.t >= PARADO_MS;

  const inicio = parado
    ? rastro.length - 1
    : rastro.findLastIndex(
        (p) => Math.hypot(ponto.x - p.x, ponto.y - p.y) >= RUMO_RECUO_PX
      );

  const estendido: readonly PontoNoTempo[] = [
    ...rastro.slice(Math.max(inicio, 0)),
    ponto
  ];

  return estendido.slice(-RASTRO_MAX);
}

/**
 * O ponteiro desce a caminho da gaveta: do começo do rastro até aqui, desceu
 * RUMO_INCLINACAO px ou mais por px de lado. Quem subiu ao gatilho e virou
 * para baixo é medido do ponto mais alto. Sem caminho para medir, vale como
 * rumo, e a troca espera o ponteiro parar.
 */
export function rumoAGaveta(rastro: readonly Ponto[]) {
  const atual = rastro.at(-1);
  const inicio = rastro[0];

  if (!atual || !inicio) return false;

  const topo = rastro.reduce((alto, p) => (p.y <= alto.y ? p : alto));

  const virou =
    atual.y - topo.y >= RUMO_VIRADA_PX && inicio.y - topo.y >= RUMO_VIRADA_PX;

  const ancora = virou ? topo : inicio;

  return (
    atual.y - ancora.y + RUMO_FOLGA_PX >=
    RUMO_INCLINACAO * Math.abs(atual.x - ancora.x)
  );
}

export function ehMovimentoReal(ultimo: Ponto | null, x: number, y: number) {
  return ultimo === null || ultimo.x !== x || ultimo.y !== y;
}

export function proximaCompacta(atual: boolean, scrollY: number) {
  return scrollY > (atual ? SAI_COMPACTA_PX : ENTRA_COMPACTA_PX);
}

/** -1, 0 ou 1: o lado de onde o conteúdo novo entra na gaveta. */
export function sentidoDaTroca(estado: EstadoPlaca, ordem: readonly IdMenu[]) {
  if (estado.fase !== 'aberta' && estado.fase !== 'fechando') return 0;

  if (estado.anterior === null) return 0;

  const passo = ordem.indexOf(estado.menu) - ordem.indexOf(estado.anterior);

  if (passo > 0) return 1;

  return passo < 0 ? -1 : 0;
}

export interface Placa {
  readonly aberto: IdMenu | null;
  /** Ponteiro na zona: a gaveta prepara a primeira imagem de cada painel. */
  readonly naZona: boolean;
  readonly sentido: -1 | 0 | 1;
  /** Ponteiro na zona ou menu aberto: a geometria da placa não pode mudar. */
  readonly travada: boolean;
  /**
   * A zona do ponteiro: placa, ponte e gaveta. Clique e foco fora dela
   * fecham, e sair dela é o único jeito de o ponteiro fechar a gaveta.
   */
  readonly raiz: RefObject<HTMLDivElement | null>;
  /** Vai no elemento que é a área de hit do gatilho. */
  alvo(menu: IdMenu): { 'data-menu': IdMenu };
  gatilho(menu: IdMenu): {
    id: string;
    'aria-expanded': boolean;
    'aria-controls': string;
    onClick: () => void;
    onKeyDown: (e: KeyboardEvent) => void;
    ref: (el: HTMLButtonElement | null) => void;
  };
  /** A gaveta: o hook liga nela o Tab que sai pelo fim. */
  readonly gaveta: RefObject<HTMLDivElement | null>;
}

export const idPainel = (menu: IdMenu) => `placa-painel-${menu}`;
export const idGatilho = (menu: IdMenu) => `placa-gatilho-${menu}`;

function ondeNaZona(alvo: Element, gaveta: HTMLElement | null) {
  if (gaveta?.contains(alvo)) return 'gaveta';

  return alvo.closest('a, button') ? 'outro-item' : 'fundo';
}

function linksDoPainel(menu: IdMenu) {
  return [
    ...(document
      .getElementById(idPainel(menu))
      ?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? [])
  ];
}

/**
 * Liga o reducer ao relógio (um timer por fase com prazo) e ao documento
 * (Esc, clique e foco fora, troca de rota). Toque não tem hover: só o clique.
 */
export function usePlaca(ordem: readonly IdMenu[]) {
  const [estado, despachar] = useReducer(reduzirPlaca, PLACA_INICIAL);
  const [naZona, setNaZona] = useState(false);
  const raiz = useRef<HTMLDivElement | null>(null);
  const gaveta = useRef<HTMLDivElement | null>(null);
  const gatilhos = useRef(new Map<IdMenu, HTMLButtonElement>());
  const pathname = usePathname();
  const aberto = menuVisivel(estado);

  useEffect(() => {
    const zona = raiz.current;

    if (!zona) return;

    let ultimo: Ponto | null = null;
    let rastro: readonly PontoNoTempo[] = [];
    let sob: IdMenu | null = null;

    const aoMover = (e: globalThis.PointerEvent) => {
      if (e.pointerType === 'touch') return;

      const ponto = { x: e.clientX, y: e.clientY };
      const real = ehMovimentoReal(ultimo, ponto.x, ponto.y);
      const agora = performance.now();

      ultimo = ponto;

      if (real) rastro = estenderRastro(rastro, { ...ponto, t: agora });

      const alvo =
        e.target instanceof Element && zona.contains(e.target)
          ? e.target
          : null;

      const id = alvo?.closest<HTMLElement>('[data-menu]')?.dataset.menu;
      const menu = ordem.find((m) => m === id) ?? null;

      if (!alvo) return;

      if (menu === null) {
        if (real) sob = null;
        despachar({
          tipo: 'ponteiro-fora-de-gatilho',
          onde: ondeNaZona(alvo, gaveta.current),
          real
        });

        return;
      }

      const tipo = menu === sob ? 'ponteiro-moveu' : 'ponteiro-entrou';

      if (real) sob = menu;
      despachar({
        tipo,
        menu,
        agora,
        real,
        rumoAGaveta: real && rastro.length > 1 && rumoAGaveta(rastro)
      });
    };

    const aoEntrar = (e: globalThis.PointerEvent) => {
      if (e.pointerType === 'touch') return;

      setNaZona(true);
      despachar({ tipo: 'ponteiro-entrou-na-zona' });
    };

    const aoSair = (e: globalThis.PointerEvent) => {
      if (e.pointerType === 'touch') return;

      sob = null;
      rastro = [];
      setNaZona(false);
      despachar({ tipo: 'ponteiro-saiu-da-zona' });
    };

    document.addEventListener('pointermove', aoMover, { passive: true });
    zona.addEventListener('pointerenter', aoEntrar);
    zona.addEventListener('pointerleave', aoSair);

    return () => {
      document.removeEventListener('pointermove', aoMover);
      zona.removeEventListener('pointerenter', aoEntrar);
      zona.removeEventListener('pointerleave', aoSair);
    };
  }, [ordem]);

  useEffect(() => {
    if (estado.fase === 'aberta' && estado.retida) {
      // WARNING: o setTimeout trunca atraso fracionário e dispara antes; o evento leva o prazo.
      const prazo = estado.retida.desde + PARADO_MS;

      const t = setTimeout(
        () => despachar({ tipo: 'venceu-retida', agora: prazo }),
        Math.max(0, prazo - performance.now())
      );

      return () => clearTimeout(t);
    }

    if (estado.fase === 'fechando') {
      const t = setTimeout(() => despachar({ tipo: 'venceu-fecha' }), FECHA_MS);

      return () => clearTimeout(t);
    }

    if (estado.fase === 'fechada' && estado.devolverFocoA) {
      gatilhos.current.get(estado.devolverFocoA)?.focus();
    }
  }, [estado]);

  useEffect(() => {
    despachar({ tipo: 'navegou' });
  }, [pathname]);

  useEffect(() => {
    if (aberto === null) return;

    const aoTeclar = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;

      e.preventDefault();
      despachar({ tipo: 'esc' });
    };

    const aoApontar = (e: globalThis.PointerEvent) => {
      if (e.target instanceof Node && !raiz.current?.contains(e.target)) {
        despachar({ tipo: 'fora' });
      }
    };

    const aoFocar = (e: FocusEvent) => {
      const alvo = e.target;

      if (
        alvo instanceof Node &&
        !gaveta.current?.contains(alvo) &&
        ![...gatilhos.current.values()].some((g) => g === alvo)
      ) {
        despachar({ tipo: 'fora' });
      }
    };

    document.addEventListener('keydown', aoTeclar);
    document.addEventListener('pointerdown', aoApontar);
    document.addEventListener('focusin', aoFocar);

    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.removeEventListener('pointerdown', aoApontar);
      document.removeEventListener('focusin', aoFocar);
    };
  }, [aberto]);

  const gatilho = useCallback(
    (menu: IdMenu) => ({
      id: idGatilho(menu),
      'aria-expanded': aberto === menu,
      'aria-controls': idPainel(menu),
      onClick: () =>
        despachar({ tipo: 'clique', menu, agora: performance.now() }),
      onKeyDown: (e: KeyboardEvent) => {
        const entrarNoPainel =
          e.key === 'ArrowDown' ||
          (e.key === 'Tab' && !e.shiftKey && aberto === menu);

        if (!entrarNoPainel) return;

        e.preventDefault();
        flushSync(() =>
          despachar({ tipo: 'teclado-abriu', menu, agora: performance.now() })
        );
        linksDoPainel(menu)[0]?.focus();
      },
      ref: (el: HTMLButtonElement | null) => {
        if (el) gatilhos.current.set(menu, el);
        else gatilhos.current.delete(menu);
      }
    }),
    [aberto]
  );

  useEffect(() => {
    const el = gaveta.current;

    if (!el) return;

    const aoTeclar = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Tab' || aberto === null) return;

      const links = linksDoPainel(aberto);
      const dono = gatilhos.current.get(aberto);

      if (e.shiftKey && document.activeElement === links[0]) {
        e.preventDefault();
        dono?.focus();

        return;
      }

      if (!e.shiftKey && document.activeElement === links.at(-1)) {
        e.preventDefault();

        const focaveis = [
          ...(dono
            ?.closest('nav')
            ?.querySelectorAll<HTMLElement>('a, button') ?? [])
        ];

        const proximo = dono ? focaveis[focaveis.indexOf(dono) + 1] : undefined;

        despachar({ tipo: 'fora' });
        proximo?.focus();
      }
    };

    el.addEventListener('keydown', aoTeclar);

    return () => el.removeEventListener('keydown', aoTeclar);
  }, [aberto]);

  const placa: Placa = {
    aberto,
    naZona,
    sentido: sentidoDaTroca(estado, ordem),
    travada: naZona || aberto !== null,
    raiz,
    alvo: (menu: IdMenu) => ({ 'data-menu': menu }),
    gatilho,
    gaveta
  };

  return placa;
}

/**
 * `compacta` só muda com a placa destravada: enquanto `travada` vale, a
 * rolagem não é lida, e a mudança pendente entra quando ela solta.
 * `animar`: falso do HTML do servidor até dois quadros depois da hidratação,
 * para quem recarrega já rolado ver a placa compacta sem a animação de encolher.
 */
export function useCompacta(travada: boolean) {
  const [compacta, setCompacta] = useState(false);
  const [animar, setAnimar] = useState(false);

  useLayoutEffect(() => {
    if (travada) return;

    const seguir = () => {
      const y = window.scrollY;

      setCompacta((atual) => proximaCompacta(atual, y));
    };

    seguir();
    window.addEventListener('scroll', seguir, { passive: true });

    return () => window.removeEventListener('scroll', seguir);
  }, [travada]);

  useEffect(() => {
    let quadro = requestAnimationFrame(() => {
      quadro = requestAnimationFrame(() => setAnimar(true));
    });

    return () => cancelAnimationFrame(quadro);
  }, []);

  return { compacta, animar };
}
