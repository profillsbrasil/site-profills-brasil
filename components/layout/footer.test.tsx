import { IndicacaoProvider } from '@/components/indicacao/indicacaoProvider';
import type { IndicacaoPayload } from '@/lib/indicacao/tipos';
import { render, screen } from '@testing-library/react';

import Footer from './footer';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/components/ui/blur-fade', () => ({
  BlurFade: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

vi.mock('./gridPatternBg', () => ({ GridPattern: () => null }));

vi.mock('next/image', () => ({ default: 'img' }));

const rota = vi.hoisted(() => ({ atual: '/' }));

vi.mock('next/navigation', () => ({ usePathname: () => rota.atual }));

function jwtFalso(payload: IndicacaoPayload) {
  const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64url');

  return `${b64('{"alg":"HS256"}')}.${b64(JSON.stringify(payload))}.x`;
}

afterEach(() => {
  rota.atual = '/';
  document.cookie = 'profills_indicacao=; max-age=0; path=/';
});

function renderFooter() {
  return render(
    <IndicacaoProvider>
      <Footer />
    </IndicacaoProvider>
  );
}

describe('Footer', () => {
  it('sem Indicação mostra os contatos padrão nos três cards', () => {
    renderFooter();
    expect(
      screen.getByText('comercial@profillsdobrasil.com.br')
    ).toBeInTheDocument();
    expect(
      screen.getByText('suporte@profillsdobrasil.com.br')
    ).toBeInTheDocument();

    const vendas = screen.getByLabelText(
      'Conversar no WhatsApp com Vendas/Peças'
    );

    expect(vendas).toHaveAttribute(
      'href',
      expect.stringContaining('wa.me/5541997851998')
    );
  });

  it('no HTML do servidor o card Vendas/Peças sai sem href nem e-mail', () => {
    const html = renderToString(
      <IndicacaoProvider>
        <Footer />
      </IndicacaoProvider>
    );

    const doc = new DOMParser().parseFromString(html, 'text/html');

    const vendas = doc.querySelector(
      '[aria-label="Conversar no WhatsApp com Vendas/Peças"]'
    );

    expect(vendas).not.toBeNull();
    expect(vendas?.hasAttribute('href')).toBe(false);
    expect(html).not.toContain('comercial@profillsdobrasil.com.br');

    expect(
      doc
        .querySelector(
          '[aria-label="Conversar no WhatsApp com Suporte e Assistência Técnica"]'
        )
        ?.getAttribute('href')
    ).toContain('wa.me');
    expect(html).toContain('mailto:suporte@profillsdobrasil.com.br');
    expect(html).toContain('mailto:compras@profillsdobrasil.com.br');
  });

  it.each([
    ['/', 'navy'],
    ['/maquinas', 'navy'],
    ['/sobre', 'claro'],
    ['/download', 'claro'],
    ['/servicos-personalizados', 'claro'],
    ['/projetos/profills-erp', 'claro']
  ])('em %s o footer sai no tema %s', (pathname, tema) => {
    rota.atual = pathname;
    renderFooter();
    expect(screen.getByRole('contentinfo')).toHaveAttribute('data-tema', tema);
  });

  it('leva ao blog', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute(
      'href',
      '/blog'
    );
  });

  it('leva à política de privacidade', () => {
    renderFooter();
    expect(
      screen.getByRole('link', { name: 'Política de Privacidade' })
    ).toHaveAttribute('href', '/politica-de-privacidade');
  });

  it('mostra o logo da Pro-Fills Cartons sem link', () => {
    renderFooter();
    expect(screen.getByAltText('Pro-Fills Cartons').closest('a')).toBeNull();
  });

  it('com Indicação troca só o card Vendas/Peças', () => {
    document.cookie = `profills_indicacao=${jwtFalso({
      codigo: 'MARIA-10',
      nome: 'Maria Silva',
      email: 'maria@profills.com.br',
      contato: '11987654321',
      consultadoEm: '2026-09-02T12:00:00.000Z'
    })}; path=/`;
    renderFooter();

    expect(
      screen.getByText('maria@profills.com.br').closest('a')
    ).toHaveAttribute('href', 'mailto:maria@profills.com.br');
    expect(screen.queryByText('comercial@profillsdobrasil.com.br')).toBeNull();
    expect(
      screen.getByLabelText('Conversar no WhatsApp com Vendas/Peças')
    ).toHaveAttribute('href', expect.stringContaining('wa.me/5511987654321'));
    expect(
      screen.getByLabelText(
        'Conversar no WhatsApp com Suporte e Assistência Técnica'
      )
    ).toHaveAttribute('href', expect.stringContaining('wa.me/5541997851998'));
    expect(
      screen.getByText('suporte@profillsdobrasil.com.br')
    ).toBeInTheDocument();
  });
});
