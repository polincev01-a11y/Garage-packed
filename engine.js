import { CARS } from './cars.js';

export const MAX_EN = 50;
export const REGEN_S = 40;
export const SPIN_COST = 500;
const KEY = 'pocket_garage_v2';

const tg = window.Telegram && window.Telegram.WebApp;
export function getTgUser() {
  return tg?.initDataUnsafe?.user || { id: 'local', first_name: 'Гонщик', username: '' };
}

export function haptic(type = 'light') {
  try { tg?.HapticFeedback?.impactOccurred(type); } catch {}
}

export function loadState() {
  const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
  return raw || {
    bal: 5000,
    en: MAX_EN,
    lastTick: Date.now(),
    garage: {},
    archive: [],
    featuredCarId: null,
    totalSpins: 0
  };
}

export function saveState(st) {
  localStorage.setItem(KEY, JSON.stringify(st));
}

export function syncEnergy(st) {
  const now = Date.now();
  if (st.en >= MAX_EN) { st.lastTick = now; return 0; }
  const elapsed = Math.floor((now - st.lastTick) / 1000);
  const add = Math.floor(elapsed / REGEN_S);
  if (add > 0) {
    st.en = Math.min(MAX_EN, st.en + add);
    st.lastTick += add * REGEN_S * 1000;
  }
  return REGEN_S - (elapsed % REGEN_S);
}

export function pickCar() {
  const r = Math.random() * 100;
  let acc = 0;
  for (const c of CARS) {
    acc += c.chance;
    if (r <= acc) return c;
  }
  return CARS[CARS.length - 1];
}

export function exportSave(st) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(st))));
}

export function importSave(code) {
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    if (typeof parsed.bal === 'number' && parsed.garage) return parsed;
  } catch {}
  return null;
}
