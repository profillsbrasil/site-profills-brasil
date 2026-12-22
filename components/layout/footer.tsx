'use client';

import { useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useContatoComercial } from '@/components/indicacao/useContatoComercial';
import { CONTATO_PADRAO } from '@/lib/data/contatos';
import { CNPJ } from '@/lib/seo/site';
import { cn } from '@/lib/utils';
import { waLink } from '@/lib/utils/whatsapp';
import logoProfills from '@/public/logo-branco.png';
import logoProfillsCor from '@/public/logo.png';
import logoCartonsEscuro from '@/public/profills-cartons-escuro.png';
import logoCartoonsRanca from '@/public/profills-cartoons-ranca.png';

import { GridPattern } from './gridPatternBg';
import { NAVEGACAO } from './navegacao';
import { WhatsAppIcon, socialLinks } from './socialLinks';
import { temaDoPe } from './temaDoPe';

const ANO_ATUAL = new Date().getFullYear();

const LINKS = [
  { rotulo: 'Máquinas', href: '/maquinas' },
  { rotulo: 'Serviços', href: '/servicos-personalizados' },
  ...NAVEGACAO.links
];

const classeLink =
  'transition-colors hover:text-(--rodape-titulo) hover:underline hover:decoration-accent hover:underline-offset-4 focus-visible:text-(--rodape-titulo) focus-visible:underline focus-visible:decoration-accent focus-visible:underline-offset-4 focus-visible:outline-none';

const classeEmail = cn(
  'min-h-5 font-mono text-[0.8rem] break-all text-(--rodape-titulo)',
  classeLink
);

const classeMarca = 'marca-registro max-lg:hidden';

const setoresFixos = [
  {
    titulo: 'Suporte técnico',
    email: CONTATO_PADRAO.suporte.email,
    whatsapp: waLink(
      CONTATO_PADRAO.suporte.telefone,
      'Olá! Vim pelo site da Profills e preciso de suporte técnico.'
    ),
    ariaLabel: 'Conversar no WhatsApp com Suporte e Assistência Técnica',
    aguardando: false
  },
  {
    titulo: 'Compras',
    email: CONTATO_PADRAO.compras.email,
    whatsapp: waLink(
      CONTATO_PADRAO.compras.telefone,
      'Olá! Vim pelo site da Profills e quero falar com Compras.'
    ),
    ariaLabel: 'Conversar no WhatsApp com Compras (Fornecedores)',
    aguardando: false
  }
];

export default function Footer() {
  const [copiedCnpj, setCopiedCnpj] = useState(false);
  const resetTimerRef = useRef<number | null>(null);
  const comercial = useContatoComercial();
  const tema = temaDoPe(usePathname());
  const claro = tema === 'claro';

  const setores = [
    {
      titulo: 'Vendas e peças',
      email: comercial.email,
      whatsapp: comercial.whatsapp(
        'Olá! Vim pelo site da Profills e quero falar com Vendas/Peças.'
      ),
      ariaLabel: 'Conversar no WhatsApp com Vendas/Peças',
      aguardando: !comercial.pronto
    },
    ...setoresFixos
  ];

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleCopyCnpj() {
    try {
      await navigator.clipboard.writeText(CNPJ);
      setCopiedCnpj(true);

      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }

      resetTimerRef.current = window.setTimeout(() => {
        setCopiedCnpj(false);
      }, 2000);
    } catch {
      setCopiedCnpj(false);
    }
  }

  return (
    <footer
      data-tema={tema}
      className='rodape relative overflow-hidden border-t border-dashed border-(--rodape-tracejado-sutil) bg-(--rodape-fundo) text-sm text-(--rodape-texto)'>
      <GridPattern className='stroke-(--rodape-grade)' />

      <div className='relative mx-auto max-w-6xl px-4'>
        <div className='border-x border-dashed border-(--rodape-tracejado)'>
          <div className='grid items-center gap-x-8 gap-y-4 px-5 py-6 md:px-6 lg:grid-cols-[1fr_auto_1fr]'>
            <Link href='/' aria-label='Profills Brasil' className='w-fit'>
              <Image
                src={claro ? logoProfillsCor : logoProfills}
                alt='Logo Profills'
                width={claro ? logoProfillsCor.width : logoProfills.width}
                className={claro ? '-my-2.5 -ml-1 h-13 w-auto' : 'h-8 w-auto'}
              />
            </Link>
            <nav
              aria-label='Rodapé'
              className='flex flex-wrap gap-x-6 gap-y-1 font-medium text-(--rodape-titulo)'>
              {LINKS.map(({ href, rotulo }) => (
                <Link key={href} href={href} className={classeLink}>
                  {rotulo}
                </Link>
              ))}
            </nav>
            <div className='flex items-center gap-4 lg:justify-self-end'>
              {socialLinks.map(({ href, Icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={label}
                  className='transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none'>
                  <Icon className='size-5' />
                </Link>
              ))}
            </div>
          </div>

          <div className='relative grid border-t border-dashed border-(--rodape-tracejado) lg:grid-cols-3'>
            {setores.map((setor, indice) => (
              <div
                key={setor.titulo}
                className={cn(
                  'relative grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-x-4 gap-y-1 px-5 py-6 md:px-6',
                  indice > 0 &&
                    'border-t border-dashed border-(--rodape-tracejado) lg:border-t-0 lg:border-l'
                )}>
                <span
                  aria-hidden
                  className={cn(classeMarca, '-top-1.5 -left-1.5')}
                />
                <h3 className='text-[0.95rem] font-semibold text-(--rodape-titulo)'>
                  {setor.titulo}
                </h3>
                <a
                  href={setor.aguardando ? undefined : setor.whatsapp}
                  aria-label={setor.ariaLabel}
                  aria-disabled={setor.aguardando || undefined}
                  {...(!setor.aguardando && {
                    target: '_blank',
                    rel: 'noopener noreferrer'
                  })}
                  className='col-start-2 row-span-2 row-start-1 grid size-11 place-items-center rounded-xs border border-dashed border-(--rodape-tracejado) text-(--rodape-zap) transition-colors hover:border-solid hover:border-accent hover:bg-accent hover:text-white focus-visible:border-solid focus-visible:border-accent focus-visible:bg-accent focus-visible:text-white focus-visible:outline-none'>
                  <WhatsAppIcon className='size-5' />
                </a>
                <a
                  href={setor.aguardando ? undefined : `mailto:${setor.email}`}
                  aria-disabled={setor.aguardando || undefined}
                  className={cn('col-start-1', classeEmail)}>
                  {setor.aguardando ? '' : setor.email}
                </a>
              </div>
            ))}
            <span
              aria-hidden
              className={cn(classeMarca, '-top-1.5 -right-1.5')}
            />
          </div>
        </div>

        <div className='relative flex flex-col gap-x-6 gap-y-3 border-t border-dashed border-(--rodape-tracejado) px-5 pt-4 pb-8 text-[0.8rem] text-(--rodape-texto-2) md:px-6 lg:flex-row lg:items-center lg:justify-between'>
          <span aria-hidden className={cn(classeMarca, '-top-1.5 -left-1.5')} />
          <span
            aria-hidden
            className={cn(classeMarca, '-top-1.5 -right-1.5')}
          />
          <div className='flex flex-col gap-x-6 gap-y-1 lg:flex-row lg:items-center'>
            <p>
              <span className='text-accent'>&copy;</span> {ANO_ATUAL} Profills
              Brasil. Todos os direitos reservados.
            </p>
            <button
              type='button'
              aria-label='Copiar CNPJ'
              onClick={handleCopyCnpj}
              className={cn(
                'w-fit cursor-copy font-mono tabular-nums',
                classeLink
              )}>
              <span aria-live='polite'>
                {copiedCnpj ? 'CNPJ copiado' : `CNPJ ${CNPJ}`}
              </span>
            </button>
            <Link
              href='/politica-de-privacidade'
              className={cn('w-fit', classeLink)}>
              Política de Privacidade
            </Link>
          </div>
          <Link
            href='#'
            aria-label='Conheça também: Profills Cartoons Branca'
            className='group flex w-fit items-center gap-2.5'>
            <span className='text-[0.68rem] tracking-wider uppercase'>
              Conheça também
            </span>
            <Image
              src={claro ? logoCartonsEscuro : logoCartoonsRanca}
              alt='Profills Cartoons Ranca'
              sizes='119px'
              className='h-7 w-auto transition duration-300 group-hover:brightness-110'
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
