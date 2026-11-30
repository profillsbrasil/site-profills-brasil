import type { Embalagem3d } from '@/lib/data/embalagens3d';
import { envasadoraStandUpPouchSpeed as piloto } from '@/lib/data/maquinas/envasadora-stand-up-pouch-speed';
import { render, screen } from '@testing-library/react';

import { EmbalagemBloco } from '../embalagemBloco';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({
  default: 'img'
}));

vi.mock('next/dynamic', () => ({
  default: () =>
    function Modelo3dMock(props: { embalagem: Embalagem3d }) {
      return (
        <div
          data-testid='modelo-3d'
          data-model-src={props.embalagem.glb}
          data-camera-orbit={props.embalagem.cameraOrbit}
          data-poster={JSON.stringify(props.embalagem.poster)}
        />
      );
    }
}));

describe('EmbalagemBloco', () => {
  it('renderiza o 3D quando a máquina tem embalagem3d', () => {
    render(<EmbalagemBloco maquina={piloto} />);
    const modelo3d = screen.getByTestId('modelo-3d');
    expect(modelo3d).toBeInTheDocument();
    expect(modelo3d).toHaveAttribute(
      'data-model-src',
      '/embalagens-3d/pouch.glb'
    );
    expect(modelo3d).toHaveAttribute('data-camera-orbit', '27deg 80deg 100%');
    expect(modelo3d.getAttribute('data-poster')).toMatch(/embalagens3d\/pouch/);
  });

  it('cai para a foto quando não há glb', () => {
    render(<EmbalagemBloco maquina={{ ...piloto, embalagem3d: undefined }} />);
    expect(screen.queryByTestId('modelo-3d')).toBeNull();
    expect(screen.getByAltText(/embalagem/i)).toBeInTheDocument();
  });

  it('renderiza as specs de embalagem como pares rótulo/valor', () => {
    render(<EmbalagemBloco maquina={piloto} />);
    expect(screen.getByText('Largura do filme')).toBeInTheDocument();
    expect(screen.getByText('320 a 650 mm')).toBeInTheDocument();
  });

  it('liga a máquina à página da família da embalagem', () => {
    render(
      <EmbalagemBloco
        maquina={piloto}
        familias={[{ slug: 'sache', titulo: 'Envasadoras de sachê' }]}
      />
    );

    expect(
      screen.getByRole('link', { name: 'Envasadoras de sachê' })
    ).toHaveAttribute('href', '/maquinas/embalagem/sache');
  });
});
