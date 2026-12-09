import type { Metadata, Viewport } from 'next';
import {
  Atkinson_Hyperlegible_Next,
  Big_Shoulders,
  Doto,
  Martian_Mono
} from 'next/font/google';

import { CHAVE_PONTO, CONFRATERNIZACAO } from '@/lib/data/confraternizacao';
import brinde from '@/lib/images/confraternizacao/gente-brinde.webp';
import chegada from '@/lib/images/confraternizacao/gente-chegada.webp';
import costas from '@/lib/images/confraternizacao/gente-costas.webp';
import mesa from '@/lib/images/confraternizacao/gente-mesa.webp';
import selfie from '@/lib/images/confraternizacao/gente-selfie.webp';
import truco from '@/lib/images/confraternizacao/gente-truco.webp';
import { linkRotaGoogleMaps, linkRotaWaze } from '@/lib/utils/rota';

import { Agenda } from './_components/agenda';
import styles from './_components/confraternizacao.module.css';
import { Foto } from './_components/foto';
import { IconeMapa } from './_components/icones';
import { Palco } from './_components/palco';
import { Ponto } from './_components/ponto';
import { SeloEquipe, SeloPonto, SeloTreze } from './_components/selos';
import { TituloRelogio } from './_components/tituloRelogio';

const display = Big_Shoulders({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--fonte-confra-display'
});

const texto = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--fonte-confra-texto'
});

const dado = Martian_Mono({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--fonte-confra-dado'
});

const relogio = Doto({
  subsets: ['latin'],
  weight: '900',
  variable: '--fonte-confra-relogio'
});

const TITULO = `${CONFRATERNIZACAO.nome} · Convite`;

const DESCRICAO =
  'Convite para a Confraternização Profills 2026. Exclusiva para os colaboradores da Profills.';

const DESCRICAO_SOCIAL =
  'Um dia para celebrar, sem olhar o relógio. Exclusiva para os colaboradores da Profills. Bata o ponto e veja quando e onde.';

const CARD_SOCIAL = {
  url: '/confraternizacao/og.jpg',
  width: 1200,
  height: 630,
  alt: CONFRATERNIZACAO.nome
};

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: '/confraternizacao' },
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    url: '/confraternizacao',
    title: CONFRATERNIZACAO.nome,
    description: DESCRICAO_SOCIAL,
    images: [CARD_SOCIAL]
  },
  twitter: {
    card: 'summary_large_image',
    title: CONFRATERNIZACAO.nome,
    description: DESCRICAO_SOCIAL,
    images: [CARD_SOCIAL.url]
  }
};

export const viewport: Viewport = {
  themeColor: '#26124d'
};

const PONTO_ANTES_DA_PINTURA = `try{if(localStorage.getItem(${JSON.stringify(CHAVE_PONTO)}))document.documentElement.dataset.confraPonto='batido'}catch(e){}`;

const inicio = new Date(CONFRATERNIZACAO.inicio);
const fuso = { timeZone: CONFRATERNIZACAO.fusoHorario } as const;

function realcar(
  texto: string,
  trechos: readonly string[],
  Marca: 'em' | 'strong'
) {
  const partes = texto.split(new RegExp(`(${trechos.join('|')})`));

  return partes.map((parte, i) =>
    trechos.includes(parte) ? <Marca key={i}>{parte}</Marca> : parte
  );
}

export default function ConfraternizacaoPage() {
  const c = CONFRATERNIZACAO;
  const rotaMaps = linkRotaGoogleMaps(c.local);
  const rotaWaze = linkRotaWaze(c.local);

  return (
    <Ponto
      className={`${styles.raiz} ${display.variable} ${texto.variable} ${dado.variable} ${relogio.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: PONTO_ANTES_DA_PINTURA }} />
      <svg className={styles.filtros} aria-hidden='true'>
        <filter id='tinta' x='-5%' y='-5%' width='110%' height='110%'>
          <feTurbulence
            type='fractalNoise'
            baseFrequency='1.1'
            numOctaves='2'
            seed='4'
            result='ruido'
          />
          <feColorMatrix
            in='ruido'
            type='matrix'
            values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.6'
            result='falhas'
          />
          <feComposite
            in='SourceGraphic'
            in2='falhas'
            operator='in'
            result='manchado'
          />
          <feTurbulence
            type='fractalNoise'
            baseFrequency='0.05'
            numOctaves='2'
            seed='9'
            result='onda'
          />
          <feDisplacementMap
            in='manchado'
            in2='onda'
            scale='3.5'
            xChannelSelector='R'
            yChannelSelector='G'
          />
        </filter>
      </svg>

      <Palco
        data={inicio.toLocaleDateString('pt-BR', {
          ...fuso,
          weekday: 'long',
          day: 'numeric',
          month: 'long'
        })}
        hora={inicio.toLocaleTimeString('pt-BR', {
          ...fuso,
          hour: '2-digit',
          minute: '2-digit'
        })}
        local={c.localNome ?? 'Local no mapa'}
        rotaMaps={rotaMaps}
        rotaWaze={rotaWaze}
      />

      <div className={styles.convite} id='convite'>
        <section className={styles.bloco} aria-label='O convite'>
          <Foto
            imagem={chegada}
            alt='Dois colegas se abraçam rindo na chegada, com a camiseta roxa dos XIII anos'
            fita={styles.fita1}
          />
          <p className={styles.chamada}>
            {realcar(c.chamada, [c.chamadaDestaque], 'em')}
          </p>
          <div className={styles.abertura}>
            {c.abertura.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        </section>

        <section className={styles.bloco} aria-label='Quem pode ir'>
          <Foto
            imagem={costas}
            alt='Três colaboradores de costas, abraçados, com a camiseta roxa dos XIII anos'
            fita={styles.fita2}
          />
          <SeloEquipe
            titulo={c.seloEquipe.titulo}
            detalhe={c.seloEquipe.detalhe}
          />
          <p>{realcar(c.exclusivo, [c.exclusivoDestaque], 'strong')}</p>
        </section>

        <section className={styles.bloco}>
          <Foto imagem={truco} alt='' fita={styles.fita3} />
          <h2>{c.blocos.truco.titulo}</h2>
          <p>{c.blocos.truco.texto}</p>
        </section>

        <section className={styles.bloco}>
          <Foto imagem={selfie} alt='' fita={styles.fita4} />
          <h2>{c.blocos.fotos.titulo}</h2>
          <p>{c.blocos.fotos.texto}</p>
        </section>

        <section className={styles.bloco}>
          <Foto imagem={mesa} alt='' fita={styles.fita5} />
          <TituloRelogio>{c.blocos.relogio.titulo}</TituloRelogio>
          <p>{c.blocos.relogio.texto}</p>
          <SeloPonto />
        </section>

        <section
          className={`${styles.bloco} ${styles.historia}`}
          aria-label='13 anos'>
          <SeloTreze />
          <svg
            className={styles.arcos13}
            viewBox='0 0 600 330'
            aria-hidden='true'
            fill='none'
            stroke='currentColor'
            strokeWidth='3'
            strokeLinecap='round'>
            <path
              d='M30 326 A 270 270 0 0 1 570 326'
              strokeDasharray='52 14 6 14'
            />
            <path
              d='M104 326 A 196 196 0 0 1 496 326'
              strokeDasharray='5 15'
              opacity='.75'
            />
          </svg>
          <h2>
            <span className='sr-only'>XIII anos. </span>
            {c.historiaTitulo.antes} <em>{c.historiaTitulo.destaque}</em>
          </h2>
          <p>{realcar(c.historia, c.historiaDestaques, 'strong')}</p>
          <p className={styles.prontos}>
            {c.prontos}
            <svg
              viewBox='0 0 48 16'
              aria-hidden='true'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.4'
              strokeLinecap='round'
              strokeLinejoin='round'>
              <path d='M2 8h42M36 2l8 6-8 6' />
            </svg>
          </p>
        </section>

        <section className={styles.bloco} aria-label='Votos'>
          <Foto imagem={brinde} alt='' fita={styles.fita6} />
          <div className={styles.bloco}>
            {c.votos.map((voto) => (
              <p key={voto} className={styles.fraseVoto}>
                {voto}
              </p>
            ))}
          </div>
        </section>

        <section
          className={`${styles.cartao} ${styles.verso}`}
          aria-label='Até lá'>
          <p className={styles.frase}>{c.fecho}</p>
          <p className={styles.tchau}>{c.despedida}</p>
          <p className={styles.assina}>
            {c.assinatura.saudacao}
            <b>{c.assinatura.autor}</b>
          </p>
          <div className={styles.versoAcoes}>
            <a
              className={`${styles.btn} ${styles.btnCheio} ${styles.rotaMaps}`}
              href={rotaMaps}
              target='_blank'
              rel='noopener noreferrer'>
              <IconeMapa />
              Rota no Google Maps
            </a>
            <a
              className={`${styles.btn} ${styles.btnVazado} ${styles.btnWaze}`}
              href={rotaWaze}
              target='_blank'
              rel='noopener noreferrer'>
              Rota no Waze
            </a>
            <Agenda className={`${styles.btn} ${styles.btnVazado}`} />
          </div>
          <div className={styles.versoRodape} aria-hidden='true'>
            <span>Verso</span>
            <span>Profills do Brasil</span>
          </div>
        </section>
      </div>
      <footer className={styles.rodape}>
        <span className={styles.logoChao} role='img' aria-label='Profills' />
      </footer>
    </Ponto>
  );
}
