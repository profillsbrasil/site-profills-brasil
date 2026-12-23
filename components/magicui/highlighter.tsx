'use client';

import type React from 'react';
import { useEffect, useRef } from 'react';

import { useInView } from 'motion/react';
import { annotate } from 'rough-notation';

type AnnotationAction =
  | 'highlight'
  | 'underline'
  | 'box'
  | 'circle'
  | 'strike-through'
  | 'crossed-off'
  | 'bracket';

interface HighlighterProps {
  children: React.ReactNode;
  action?: AnnotationAction;
  color?: string;
  animationDuration?: number;
  textColor?: string;
}

function resolveColor(color: string) {
  if (typeof window === 'undefined') return color;

  if (color.startsWith('var(')) {
    const varName = color.slice(4, -1).trim();

    const resolved = getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim();

    return resolved || color;
  }

  return color;
}

export function Highlighter({
  children,
  action = 'highlight',
  color = 'var(--accent)',
  animationDuration = 600,
  textColor = 'text-white'
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);

  const isInView = useInView(elementRef, {
    once: true,
    margin: '-10%'
  });

  useEffect(() => {
    if (!isInView) return;

    const element = elementRef.current;

    if (!element) return;

    const resolvedColor = resolveColor(color);

    const annotation = annotate(element, {
      type: action,
      color: resolvedColor,
      strokeWidth: 1.5,
      animationDuration,
      iterations: 2,
      padding: 2,
      multiline: true
    });

    annotation.show();

    return () => {
      if (element) {
        annotate(element, { type: action }).remove();
      }
    };
  }, [isInView, action, color, animationDuration]);

  return (
    <span
      ref={elementRef}
      className={`relative inline-block w-fit bg-transparent ${textColor}`}>
      {children}
    </span>
  );
}
