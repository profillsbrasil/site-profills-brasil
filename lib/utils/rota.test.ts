import { linkRotaGoogleMaps, linkRotaWaze } from './rota';
import { describe, expect, it } from 'vitest';

const destino = { lat: -22.965789, lng: -49.192859 };

describe('linkRotaGoogleMaps', () => {
  it('leva só o destino, de carro', () => {
    const url = new URL(linkRotaGoogleMaps(destino));

    expect(url.origin + url.pathname).toBe('https://www.google.com/maps/dir/');
    expect(url.searchParams.get('destination')).toBe('-22.965789,-49.192859');
    expect(url.searchParams.get('travelmode')).toBe('driving');
    expect(url.searchParams.has('origin')).toBe(false);
  });
});

describe('linkRotaWaze', () => {
  it('abre a navegação até as coordenadas', () => {
    expect(linkRotaWaze(destino)).toBe(
      'https://waze.com/ul?ll=-22.965789,-49.192859&navigate=yes'
    );
  });
});
