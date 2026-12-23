'use client';

import { useRef } from 'react';

import {
  AnimatePresence,
  type MotionProps,
  type UseInViewOptions,
  type Variants,
  useInView
} from 'motion/react';
import * as m from 'motion/react-m';

type MarginType = UseInViewOptions['margin'];

interface BlurFadeProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  inView?: boolean;
  inViewMargin?: MarginType;
}

const DURACAO = 0.4;
const DESLOCAMENTO_PX = 6;

export function BlurFade({
  children,
  className,
  delay = 0,
  direction = 'down',
  inView = false,
  inViewMargin = '-50px',
  ...props
}: BlurFadeProps) {
  const ref = useRef(null);
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin });
  const isInView = !inView || inViewResult;

  const variants: Variants = {
    hidden: {
      [direction === 'left' || direction === 'right' ? 'x' : 'y']:
        direction === 'right' || direction === 'down'
          ? -DESLOCAMENTO_PX
          : DESLOCAMENTO_PX,
      opacity: 0,
      filter: 'blur(6px)'
    },
    visible: {
      [direction === 'left' || direction === 'right' ? 'x' : 'y']: 0,
      opacity: 1,
      filter: 'blur(0px)'
    }
  };

  return (
    <AnimatePresence>
      <m.div
        ref={ref}
        initial='hidden'
        animate={isInView ? 'visible' : 'hidden'}
        exit='hidden'
        variants={variants}
        transition={{
          delay: 0.04 + delay,
          duration: DURACAO,
          ease: 'easeOut',
          filter: { duration: DURACAO }
        }}
        className={className}
        {...props}>
        {children}
      </m.div>
    </AnimatePresence>
  );
}
