'use client';

import { useEffect, useRef, useState } from 'react';

import Image from 'next/image';

import { CONFRATERNIZACAO } from '@/lib/data/confraternizacao';
import parede from '@/lib/images/confraternizacao/parede-neutra.webp';

import styles from './confraternizacao.module.css';
import { bateCarimbo, diaDoCarimbo, dois, horaDoCarimbo } from './gestos';
import { IconeMapa } from './icones';
import { usePonto } from './ponto';
import { useReducedMotion } from 'motion/react';

const [primeiraPalavra, ...restoDoNome] = CONFRATERNIZACAO.nome.split(' ');

const MARCAS = Array.from({ length: 12 }, (_, i) => i * 30);

function pausa(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

function terminou(animacao: Animation) {
  return animacao.finished.then(
    () => undefined,
    () => undefined
  );
}

function girar(el: SVGElement, graus: number) {
  el.style.transform = `rotate(${graus}deg)`;
}

function bateBorrao(el: Element) {
  el.animate(
    [
      { opacity: 0, transform: 'scale(.6)' },
      { opacity: 0, transform: 'scale(.6)', offset: 0.5 },
      { opacity: 0.5, transform: 'scale(1.12)', offset: 0.66 },
      { opacity: 0.14, transform: 'scale(1)' }
    ],
    { duration: 700, easing: 'ease-out' }
  );
}

export function Palco({
  data,
  hora,
  local,
  rotaMaps,
  rotaWaze
}: {
  data: string;
  hora: string;
  local: string;
  rotaMaps: string;
  rotaWaze: string;
}) {
  const { estado, bater, carimbar, concluir } = usePonto();
  const reduzir = useReducedMotion();
  const [agora, setAgora] = useState<Date | null>(null);
  const anguloSegundos = useRef<number | null>(null);

  const relogio = useRef<HTMLDivElement>(null);
  const ponteiroHora = useRef<SVGLineElement>(null);
  const ponteiroMinuto = useRef<SVGLineElement>(null);
  const ponteiroSegundo = useRef<SVGLineElement>(null);
  const visorHora = useRef<HTMLSpanElement>(null);
  const cartao = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const carimboEntrada = useRef<HTMLDivElement>(null);
  const carimboSaida = useRef<HTMLDivElement>(null);
  const borraoEntrada = useRef<HTMLSpanElement>(null);
  const borraoSaida = useRef<HTMLSpanElement>(null);

  const aberto = estado.fase === 'aberto';
  const mostrado = estado.fase === 'aberto' ? agora : estado.hora;

  useEffect(() => {
    if (!aberto) return;

    const tique = () => setAgora(new Date());

    tique();
    const intervalo = setInterval(tique, 1000);

    return () => clearInterval(intervalo);
  }, [aberto]);

  useEffect(() => {
    const [h, m, s] = [
      ponteiroHora.current,
      ponteiroMinuto.current,
      ponteiroSegundo.current
    ];

    if (mostrado === null || h === null || m === null || s === null) return;

    const segundos = mostrado.getSeconds();
    const minutos = mostrado.getMinutes() + segundos / 60;

    girar(h, ((mostrado.getHours() % 12) + minutos / 60) * 30);
    girar(m, minutos * 6);

    const alvo = segundos * 6;
    const atual = anguloSegundos.current;

    if (atual === null || reduzir || !aberto) {
      anguloSegundos.current = alvo;
    } else {
      const volta = atual - (atual % 360) + alvo;
      const novo = volta <= atual ? volta + 360 : volta;

      if (novo - atual <= 12) {
        s.animate(
          [
            { transform: `rotate(${atual}deg)` },
            { transform: `rotate(${novo + 2.2}deg)`, offset: 0.55 },
            { transform: `rotate(${novo - 0.6}deg)`, offset: 0.8 },
            { transform: `rotate(${novo}deg)` }
          ],
          { duration: 190, easing: 'cubic-bezier(.3,0,.2,1)' }
        );
      }

      anguloSegundos.current = novo;
    }

    girar(s, anguloSegundos.current);
  }, [mostrado, aberto, reduzir]);

  useEffect(() => {
    if (estado.fase !== 'batido' || estado.origem !== 'salvo' || reduzir) {
      return;
    }

    const espera = setTimeout(() => {
      if (carimboSaida.current) bateCarimbo(carimboSaida.current, 4, 1.75, 300);
    }, 350);

    return () => clearTimeout(espera);
  }, [estado, reduzir]);

  useEffect(() => {
    if (estado.fase !== 'batendo') return;

    const elRelogio = relogio.current;
    const elSegundo = ponteiroSegundo.current;
    const elVisor = visorHora.current;
    const elCartao = cartao.current;
    const elBotao = botao.current;
    const elEntrada = carimboEntrada.current;
    const elSaida = carimboSaida.current;
    const elBorraoEntrada = borraoEntrada.current;
    const elBorraoSaida = borraoSaida.current;

    if (
      !elRelogio ||
      !elSegundo ||
      !elVisor ||
      !elCartao ||
      !elBotao ||
      !elEntrada ||
      !elSaida ||
      !elBorraoEntrada ||
      !elBorraoSaida
    ) {
      return;
    }

    const r = elCartao.getBoundingClientRect();
    const foraDaTela = r.bottom < 80 || r.top > innerHeight - 80;

    if (reduzir || (estado.origem === 'rolagem' && foraDaTela)) {
      concluir();

      return;
    }

    const coreografia = async () => {
      if (estado.origem === 'botao' && scrollY > 40) {
        scrollTo({ top: 0, behavior: 'smooth' });
        await pausa(450);
      }

      const sobe = Math.round(elCartao.offsetHeight * 0.62);

      const entra = elCartao.animate(
        [
          { transform: 'translateY(0)' },
          { transform: `translateY(${-sobe}px)` }
        ],
        { duration: 440, easing: 'cubic-bezier(.55,0,.8,.3)', fill: 'forwards' }
      );

      await terminou(entra);

      const angulo = anguloSegundos.current ?? 0;

      elRelogio.animate(
        [
          { transform: 'translateY(0)' },
          { transform: 'translateY(-5px)' },
          { transform: 'translateY(2px)' },
          { transform: 'translateY(0)' }
        ],
        { duration: 220, easing: 'ease-out' }
      );
      elSegundo.animate(
        [
          { transform: `rotate(${angulo}deg)` },
          { transform: `rotate(${angulo + 5}deg)` },
          { transform: `rotate(${angulo - 2}deg)` },
          { transform: `rotate(${angulo}deg)` }
        ],
        { duration: 420, easing: 'ease-out' }
      );
      elVisor.animate(
        [
          { opacity: 1 },
          { opacity: 0.15 },
          { opacity: 1 },
          { opacity: 0.15 },
          { opacity: 0.5 }
        ],
        { duration: 520 }
      );
      await pausa(260);

      const cai = elCartao.animate(
        [
          { transform: `translateY(${-sobe}px)` },
          { transform: 'translateY(7px)', offset: 0.62 },
          { transform: 'translateY(-3px)', offset: 0.82 },
          { transform: 'translateY(0)' }
        ],
        { duration: 560, easing: 'cubic-bezier(.5,0,.4,1)' }
      );

      entra.cancel();
      await terminou(cai);

      carimbar();
      bateCarimbo(elEntrada, -5, 1.75, 300);
      bateBorrao(elBorraoEntrada);
      await pausa(180);

      elCartao.animate(
        [
          { transform: 'translateY(0) rotate(0)' },
          { transform: 'translateY(4px) rotate(.35deg)' },
          { transform: 'translateY(0) rotate(0)' }
        ],
        { duration: 200, easing: 'ease-out' }
      );
      await pausa(520);
      await terminou(
        elBotao.animate(
          [{ opacity: 1 }, { opacity: 0, transform: 'translateY(6px)' }],
          { duration: 220, fill: 'forwards' }
        )
      );

      concluir();
      bateCarimbo(elSaida, 4, 1.75, 300);
      bateBorrao(elBorraoSaida);
    };

    void coreografia();
  }, [estado, reduzir, carimbar, concluir]);

  const parado = !aberto;

  const horaNoVisor =
    mostrado === null
      ? '--:--:--'
      : `${horaDoCarimbo(mostrado)}:${dois(mostrado.getSeconds())}`;

  return (
    <header className={styles.palco}>
      <div className={styles.parede}>
        <Image src={parede} alt='' fill preload sizes='46vw' />
      </div>
      <svg
        className={styles.arcos}
        viewBox='0 0 400 400'
        aria-hidden='true'
        fill='none'
        strokeWidth='5'
        strokeLinecap='round'>
        <path
          d='M-10 70 A 330 330 0 0 1 300 410'
          strokeDasharray='140 16 2 16 400 16 2 16'
        />
        <path
          d='M-10 190 A 230 230 0 0 1 200 410'
          strokeDasharray='90 16 2 16 300 16 2 16'
        />
        <path d='M150 300 L150 330 M150 344 L150 346' />
      </svg>
      <div
        ref={relogio}
        className={`${styles.relogio} ${parado ? styles.parado : ''}`}
        aria-hidden='true'>
        <div className={styles.relogioFace}>
          <div className={styles.mostrador}>
            <svg viewBox='0 0 100 100'>
              <g className={styles.marcas}>
                {MARCAS.map((graus) => (
                  <line
                    key={graus}
                    x1='50'
                    y1={graus % 90 === 0 ? 7 : 9}
                    x2='50'
                    y2={graus % 90 === 0 ? 17 : 14}
                    transform={`rotate(${graus} 50 50)`}
                  />
                ))}
              </g>
              <text x='50' y='33'>
                12
              </text>
              <text x='76' y='55.5'>
                3
              </text>
              <text x='50' y='80'>
                6
              </text>
              <text x='24' y='55.5'>
                9
              </text>
              <line
                ref={ponteiroHora}
                className={`${styles.ponteiro} ${styles.pH}`}
                x1='50'
                y1='50'
                x2='50'
                y2='28'
              />
              <line
                ref={ponteiroMinuto}
                className={`${styles.ponteiro} ${styles.pM}`}
                x1='50'
                y1='50'
                x2='50'
                y2='17'
              />
              <line
                ref={ponteiroSegundo}
                className={`${styles.ponteiro} ${styles.pS}`}
                x1='50'
                y1='58'
                x2='50'
                y2='13'
              />
              <circle cx='50' cy='50' r='3.6' />
            </svg>
          </div>
          <div className={styles.visor}>
            <span className={styles.visorData}>
              {mostrado ? diaDoCarimbo(mostrado) : '--- -- ---'}
            </span>
            <span ref={visorHora} className={styles.visorHora}>
              {horaNoVisor}
            </span>
            <span className={styles.visorDia}>
              {parado ? 'Relógio parado' : 'Relógio de ponto'}
            </span>
          </div>
        </div>
        <div className={styles.fenda} />
      </div>

      <div className={styles.trilho}>
        <article
          ref={cartao}
          className={styles.cartao}
          aria-labelledby='titulo-confraternizacao'>
          <div className={styles.cartaoTopo}>
            <span
              className={styles.logoTinta}
              role='img'
              aria-label='Profills'
            />
            <span className={styles.numero}>Cartão nº 2026</span>
            <h1 id='titulo-confraternizacao'>
              <span>{primeiraPalavra}</span>
              {restoDoNome.join(' ')}
            </h1>
          </div>
          <dl className={styles.linhas}>
            <div className={`${styles.linha} ${styles.dupla}`}>
              <div>
                <dt>Quando</dt>
                <dd>{data}</dd>
              </div>
              <div>
                <dt className='sr-only'>Hora</dt>
                <dd>{hora}</dd>
              </div>
            </div>
            <div className={styles.linha}>
              <dt>Onde</dt>
              <dd>{local}</dd>
            </div>
            <div className={styles.linha}>
              <dt>Quem vai</dt>
              <dd>
                {CONFRATERNIZACAO.quemVai}
                <small>{CONFRATERNIZACAO.quemVaiDetalhe}</small>
              </dd>
            </div>
          </dl>
          <div className={styles.ponto}>
            <div className={styles.celula}>
              <span className={styles.rot}>Entrada</span>
              <span className={styles.vazio} />
              <span
                ref={borraoEntrada}
                className={styles.borrao}
                aria-hidden='true'
              />
              <div
                ref={carimboEntrada}
                className={`${styles.carimbo} ${styles.carimboEntrada}`}
                aria-live='polite'>
                {estado.fase === 'aberto' ? null : (
                  <>
                    <span className={styles.cDia}>
                      {diaDoCarimbo(estado.hora)}
                    </span>
                    <span className={styles.cHora}>
                      {horaDoCarimbo(estado.hora)}
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className={styles.celula}>
              <span className={styles.rot}>Saída</span>
              <span className={styles.vazio} />
              <span
                ref={borraoSaida}
                className={styles.borrao}
                aria-hidden='true'
              />
              <div ref={carimboSaida} className={styles.carimbo}>
                <span className={styles.cGrande}>Sem hora</span>
                <span className={styles.cPeq}>para acabar</span>
              </div>
            </div>
          </div>
          <div className={styles.acoes}>
            <button
              ref={botao}
              type='button'
              className={`${styles.btn} ${styles.btnCheio} ${styles.btnPonto}`}
              disabled={!aberto}
              onClick={() => bater('botao')}>
              Bater o ponto
            </button>
            <a
              className={`${styles.btn} ${styles.btnVazado} ${styles.rotaMaps}`}
              href={rotaMaps}
              target='_blank'
              rel='noopener noreferrer'>
              <IconeMapa />
              Como chegar
            </a>
            <a
              className={`${styles.btn} ${styles.btnVazado} ${styles.btnWaze}`}
              href={rotaWaze}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Abrir a rota no Waze'>
              Waze
            </a>
          </div>
        </article>
      </div>
      <p className={styles.dica}>
        <span className={styles.dicaAberta}>
          Bata o ponto ou <a href='#convite'>role para ler o convite</a>.
        </span>
        <span className={styles.dicaBatida}>
          Ponto batido. A partir daqui, ninguém olha o relógio.{' '}
          <a href='#convite'>Leia o convite</a>.
        </span>
      </p>
    </header>
  );
}
