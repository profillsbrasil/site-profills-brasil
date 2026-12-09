'use client';

import { memo } from 'react';

import { cn } from '@/lib/utils';

import { AnimatePresence, type Variants } from 'motion/react';
import * as m from 'motion/react-m';

const transicaoPalavra = {
  y: { duration: 0.3 },
  opacity: { duration: 0.4 },
  filter: { duration: 0.3 }
};

const animacaoPalavra: Variants = {
  hidden: { opacity: 0, filter: 'blur(10px)', y: 20 },
  show: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: transicaoPalavra
  },
  exit: {
    opacity: 0,
    filter: 'blur(10px)',
    y: 20,
    transition: transicaoPalavra
  }
};

function TextAnimateBase({
  children,
  className
}: {
  children: string;
  className?: string;
}) {
  const palavras = children.split(/(\s+)/);
  const staggerChildren = 0.3 / palavras.length;

  const animacaoTitulo: Variants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { delayChildren: 0, staggerChildren }
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren, staggerDirection: -1 }
    }
  };

  return (
    <AnimatePresence mode='popLayout'>
      <m.h2
        variants={animacaoTitulo}
        initial='hidden'
        whileInView='show'
        exit='exit'
        className={cn('whitespace-pre-wrap', className)}
        viewport={{ once: true }}
        aria-label={children}>
        {palavras.map((palavra, i) => (
          <m.span
            key={`word-${palavra}-${i}`}
            variants={animacaoPalavra}
            custom={i * 0.05}
            className='inline-block whitespace-pre'
            aria-hidden>
            {palavra}
          </m.span>
        ))}
      </m.h2>
    </AnimatePresence>
  );
}

export const TextAnimate = memo(TextAnimateBase);
