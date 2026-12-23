'use client';

import { useContatoComercial } from './useContatoComercial';

/**
 * Link para o WhatsApp comercial, com o rótulo "Falar com um especialista"
 * quando não recebe outro. Client Component para que a página (SSG) continue
 * estática e só este link troque com a Indicação.
 */
export function BotaoEspecialista({
  mensagem,
  className,
  children = 'Falar com um especialista'
}: {
  mensagem: string;
  className: string;
  children?: React.ReactNode;
}) {
  const comercial = useContatoComercial();

  return (
    <a
      href={comercial.pronto ? comercial.whatsapp(mensagem) : undefined}
      aria-disabled={!comercial.pronto || undefined}
      {...(comercial.pronto && {
        target: '_blank',
        rel: 'noopener noreferrer'
      })}
      className={className}>
      {children}
    </a>
  );
}
