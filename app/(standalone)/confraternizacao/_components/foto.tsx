'use client';

import Image, { type StaticImageData } from 'next/image';

import styles from './confraternizacao.module.css';
import { useEntradaNaVista } from './gestos';

/** Foto presa por fita. Abaixo da dobra, assenta ao entrar na tela e a fita cola depois. */
export function Foto({
  imagem,
  alt,
  fita
}: {
  imagem: StaticImageData;
  alt: string;
  fita: string | undefined;
}) {
  const { ref, espera } = useEntradaNaVista<HTMLElement>({
    margin: '0px 0px -12% 0px'
  });

  return (
    <figure
      ref={ref}
      className={`${styles.foto} ${fita ?? ''} ${espera ? styles.pre : ''}`}>
      <Image
        src={imagem}
        alt={alt}
        sizes='(min-width: 1024px) 708px, calc(100vw - 54px)'
      />
    </figure>
  );
}
