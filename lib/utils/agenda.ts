type EventoAgenda = {
  uid: string;
  titulo: string;
  inicio: Date;
  fim: Date;
  local: string;
  url: string;
};

function dataIcs(data: Date) {
  return data
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
}

function textoEscapado(texto: string) {
  return texto.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
}

/** Arquivo .ics (RFC 5545) de um evento só, com as datas em UTC. */
export function textoIcs(evento: EventoAgenda, agora: Date) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Profills//Confraternizacao 2026//PT',
    'BEGIN:VEVENT',
    `UID:${evento.uid}`,
    `DTSTAMP:${dataIcs(agora)}`,
    `DTSTART:${dataIcs(evento.inicio)}`,
    `DTEND:${dataIcs(evento.fim)}`,
    `SUMMARY:${textoEscapado(evento.titulo)}`,
    `LOCATION:${textoEscapado(evento.local)}`,
    `URL:${evento.url}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}
