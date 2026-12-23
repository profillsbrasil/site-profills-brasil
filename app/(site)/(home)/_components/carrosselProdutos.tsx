'use client';

import Image from 'next/image';
import Link from 'next/link';

import { AnimatedContainer } from '@/components/AnimatedContainer';
import { BlurFade } from '@/components/ui/blur-fade';
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from '@/components/ui/carousel';
import caixaTintaDerramando from '@/lib/images/carousel/caixa-tinta-derramando.jpg';
import caixaCha from '@/lib/images/carousel/cha.jpg';
import caixaCloro from '@/lib/images/carousel/cloro-piscina.jpg';
import caixaConserva from '@/lib/images/carousel/conserva.jpg';
import caixaDoces from '@/lib/images/carousel/doces.jpg';
import caixaMarcearia from '@/lib/images/carousel/mercearia.jpg';
import caixaMinhaHorta from '@/lib/images/carousel/minha-hortinha.jpg';
import caixaOleo from '@/lib/images/carousel/oleo-aplicacao.jpg';
import caixaRacao from '@/lib/images/carousel/racao.jpg';

import Autoplay from 'embla-carousel-autoplay';

const produtos = [
  {
    id: 1,
    name: 'Caixa de Mercearia',
    imageProduct: caixaMarcearia
  },
  {
    id: 2,
    name: 'Caixa de Chá',
    imageProduct: caixaCha
  },
  {
    id: 3,
    name: 'Caixa de Conserva',
    imageProduct: caixaConserva
  },
  {
    id: 4,
    name: 'Caixa de Cloro',
    imageProduct: caixaCloro
  },
  {
    id: 5,
    name: 'Caixa de Ração',
    imageProduct: caixaRacao
  },
  {
    id: 6,
    name: 'Caixa de Doces',
    imageProduct: caixaDoces
  },
  {
    id: 7,
    name: 'Caixa de Minha Horta',
    imageProduct: caixaMinhaHorta
  },
  {
    id: 8,
    name: 'Caixa de Oleo',
    imageProduct: caixaOleo
  },
  {
    id: 9,
    name: 'Caixa de Tinta',
    imageProduct: caixaTintaDerramando
  }
];

function Cabecalho() {
  return (
    <div>
      <h2 className='text-2xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.1]'>
        Praticidade no <span className='text-accent'>dia a dia</span>
      </h2>
      <p className='text-muted-foreground mt-2.5 max-w-[52ch] text-sm md:text-base'>
        Diversos produtos já aproveitam as vantagens das embalagens Gable-Top
      </p>
    </div>
  );
}

export default function carrosselProdutos() {
  return (
    <>
      <div className='z-10 mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-12 md:hidden'>
        <Cabecalho />
        <div className='grid grid-cols-2 gap-3'>
          {produtos.slice(0, 4).map((produto, i) => (
            <BlurFade key={produto.id} delay={0.1 + i * 0.1} inView>
              <Image
                src={produto.imageProduct}
                alt={produto.name}
                sizes='50vw'
                className='h-full w-full rounded-xs object-contain'
              />
            </BlurFade>
          ))}
        </div>
        <Link
          href='/maquinas'
          className='text-accent flex items-center justify-center text-sm font-semibold hover:underline'>
          Ver mais produtos
          <span className='ml-1'>→</span>
        </Link>
      </div>

      <div className='z-10 hidden w-full px-4 py-16 md:block'>
        <div className='mx-auto flex w-full max-w-6xl flex-col justify-center gap-7'>
          <Cabecalho />
          <div className='relative rounded-xs border border-dashed border-[rgba(148,178,235,0.3)]'>
            <span
              aria-hidden
              className='absolute -top-px -left-px z-10 size-2 border-t border-l border-accent'
            />
            <span
              aria-hidden
              className='absolute -right-px -bottom-px z-10 size-2 border-r border-b border-accent'
            />
            <Carousel
              aria-label='Exemplos de embalagem'
              teclaAnterior='ArrowLeft'
              plugins={[Autoplay({ delay: 5000 })]}>
              <AnimatedContainer delay={0.3}>
                <CarouselContent className='h-full'>
                  {produtos.map((produto) => (
                    <CarouselItem key={produto.id}>
                      <Image
                        src={produto.imageProduct}
                        alt={produto.name}
                        sizes='(min-width: 1184px) 1152px, 100vw'
                        className='h-full w-full rounded-xs object-contain'
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </AnimatedContainer>
            </Carousel>
          </div>
        </div>
      </div>
    </>
  );
}
