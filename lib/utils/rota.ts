type Coordenadas = { lat: number; lng: number };

/** Rota de carro até o destino no Google Maps. Sem origem, o app parte da posição do aparelho. */
export function linkRotaGoogleMaps(destino: Coordenadas) {
  return `https://www.google.com/maps/dir/?api=1&destination=${destino.lat},${destino.lng}&travelmode=driving`;
}

/** Rota até o destino no Waze, já em modo de navegação. */
export function linkRotaWaze(destino: Coordenadas) {
  return `https://waze.com/ul?ll=${destino.lat},${destino.lng}&navigate=yes`;
}
