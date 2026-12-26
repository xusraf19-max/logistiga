const CITY_COORDS = {
  tashkent: { lat: 41.2995, lng: 69.2401 },
  toshkent: { lat: 41.2995, lng: 69.2401 },
  samarkand: { lat: 39.6542, lng: 66.9597 },
  samarqand: { lat: 39.6542, lng: 66.9597 },
  bukhara: { lat: 39.7747, lng: 64.4286 },
  buxoro: { lat: 39.7747, lng: 64.4286 },
  andijan: { lat: 40.7821, lng: 72.3442 },
  andijon: { lat: 40.7821, lng: 72.3442 },
  fergana: { lat: 40.3842, lng: 71.7843 },
  fargona: { lat: 40.3842, lng: 71.7843 },
  namangan: { lat: 40.9983, lng: 71.6726 },
  navoi: { lat: 40.0844, lng: 65.3792 },
  navoiy: { lat: 40.0844, lng: 65.3792 },
  nukus: { lat: 42.4619, lng: 59.6166 },
  urgench: { lat: 41.55, lng: 60.6333 },
  urganch: { lat: 41.55, lng: 60.6333 },
  khiva: { lat: 41.3775, lng: 60.3619 },
  xiva: { lat: 41.3775, lng: 60.3619 },
  karshi: { lat: 38.8606, lng: 65.7891 },
  qarshi: { lat: 38.8606, lng: 65.7891 },
  termez: { lat: 37.2242, lng: 67.2783 },
  termiz: { lat: 37.2242, lng: 67.2783 },
  jizzakh: { lat: 40.1158, lng: 67.8422 },
  jizzax: { lat: 40.1158, lng: 67.8422 },
  gulistan: { lat: 40.4915, lng: 68.7811 },
  guliston: { lat: 40.4915, lng: 68.7811 },
  almaty: { lat: 43.222, lng: 76.8512 },
  astana: { lat: 51.1605, lng: 71.4704 },
  shymkent: { lat: 42.3417, lng: 69.5901 },
  bishkek: { lat: 42.8746, lng: 74.5698 },
  osh: { lat: 40.514, lng: 72.8161 },
  dushanbe: { lat: 38.5598, lng: 68.787 },
  ashgabat: { lat: 37.9601, lng: 58.3261 },
  istanbul: { lat: 41.0082, lng: 28.9784 },
  dubai: { lat: 25.2048, lng: 55.2708 },
  moscow: { lat: 55.7558, lng: 37.6173 }
};

export function resolveAddressCoords(address = '', fallback = { lat: 41.2995, lng: 69.2401 }) {
  const normalized = address.toLowerCase().replace(/['`‘’]/g, '');
  for (const [city, coords] of Object.entries(CITY_COORDS)) {
    if (normalized.includes(city)) {
      return { ...coords };
    }
  }
  // Deterministic slight offset from fallback if unknown city name
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) % 1000;
  }
  const offset = ((hash % 40) - 20) * 0.04;
  return {
    lat: Number((fallback.lat + offset).toFixed(4)),
    lng: Number((fallback.lng - offset).toFixed(4))
  };
}

export function interpolateCoords(origin, destination, progressPercent) {
  const ratio = Math.max(0, Math.min(1, Number(progressPercent || 0) / 100));
  return {
    lat: Number((origin.lat + (destination.lat - origin.lat) * ratio).toFixed(5)),
    lng: Number((origin.lng + (destination.lng - origin.lng) * ratio).toFixed(5))
  };
}
