import { act } from '@testing-library/react';

import { AnimatedContainer } from './AnimatedContainer';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.restoreAllMocks();
});

it('com movimento reduzido, o conteúdo que o servidor mandou transparente aparece ao hidratar', async () => {
  const preferencia = Object.assign(new EventTarget(), {
    media: '(prefers-reduced-motion)',
    matches: false,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined
  });

  vi.spyOn(window, 'matchMedia').mockReturnValue(preferencia);

  const pagina = (
    <AnimatedContainer>
      <p>Ficha técnica</p>
    </AnimatedContainer>
  );

  const raiz = document.createElement('div');
  document.body.append(raiz);
  raiz.innerHTML = renderToString(pagina);
  expect(raiz.firstElementChild).toHaveStyle({ opacity: '0' });

  preferencia.matches = true;
  preferencia.dispatchEvent(new Event('change'));

  const root = await act(async () => hydrateRoot(raiz, pagina));

  expect(raiz.firstElementChild).not.toHaveStyle({ opacity: '0' });
  act(() => root.unmount());
  raiz.remove();
});
