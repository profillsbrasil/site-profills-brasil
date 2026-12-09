import { textoIcs } from './agenda';
import { describe, expect, it } from 'vitest';

const evento = {
  uid: 'confra-2026@profills.com',
  titulo: 'Confraternização Profills 2026',
  inicio: new Date('2026-12-11T11:00:00-03:00'),
  fim: new Date('2026-12-11T17:00:00-03:00'),
  local: '-22.965789, -49.192859',
  url: 'https://maps.app.goo.gl/LsgwotbSNvq3jafq6'
};

describe('textoIcs', () => {
  const linhas = textoIcs(evento, new Date('2026-12-09T15:30:12.345Z')).split(
    '\r\n'
  );

  it('abre e fecha o calendário com um evento só', () => {
    expect(linhas.at(0)).toBe('BEGIN:VCALENDAR');
    expect(linhas.at(-1)).toBe('END:VCALENDAR');
    expect(linhas.filter((l) => l === 'BEGIN:VEVENT')).toHaveLength(1);
  });

  it('grava as datas em UTC, sem milissegundos', () => {
    expect(linhas).toContain('DTSTART:20261211T140000Z');
    expect(linhas).toContain('DTEND:20261211T200000Z');
    expect(linhas).toContain('DTSTAMP:20261209T153012Z');
  });

  it('escapa a vírgula do local e mantém o acento do título', () => {
    expect(linhas).toContain('LOCATION:-22.965789\\, -49.192859');
    expect(linhas).toContain('SUMMARY:Confraternização Profills 2026');
  });
});
