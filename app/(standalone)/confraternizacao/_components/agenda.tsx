'use client';

import { useState } from 'react';

import { CONFRATERNIZACAO } from '@/lib/data/confraternizacao';
import { textoIcs } from '@/lib/utils/agenda';

const { nome, inicio, duracaoHoras, localNome, local, linkMapa } =
  CONFRATERNIZACAO;

function baixarIcs() {
  const comeco = new Date(inicio);

  const ics = textoIcs(
    {
      uid: 'confra-2026@profills.com',
      titulo: nome,
      inicio: comeco,
      fim: new Date(comeco.getTime() + duracaoHoras * 3600_000),
      local: [localNome, `${local.lat}, ${local.lng}`]
        .filter(Boolean)
        .join(' '),
      url: linkMapa
    },
    new Date()
  );

  const link = document.createElement('a');

  link.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  link.download = 'confraternizacao-profills-2026.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

export function Agenda({ className }: { className: string }) {
  const [baixado, setBaixado] = useState(false);

  return (
    <button
      type='button'
      className={className}
      onClick={() => {
        baixarIcs();
        setBaixado(true);
      }}>
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2.2'
        strokeLinecap='round'
        aria-hidden='true'>
        <rect x='3.5' y='5' width='17' height='15' rx='2' />
        <path d='M3.5 10h17M8 3v4M16 3v4' />
      </svg>
      <span>
        {baixado ? 'Arquivo baixado. Abra para salvar' : 'Salvar na agenda'}
      </span>
    </button>
  );
}
