export const RARITIES = {
  common: { label: 'Обычная', color: '#94a3b8' },
  rare: { label: 'Редкая', color: '#38bdf8' },
  epic: { label: 'Эпическая', color: '#c084fc' },
  legend: { label: 'Легенда', color: '#facc15' },
  excl: { label: 'Эксклюзив', color: '#fb7185' }
};

export const CARS = [
  // Эксклюзивы (ровно по 1%)
  { id: 'solaris', name: 'Hyundai Solaris I (Midnight Purple R34)', hp: 123, price: 6500, chance: 1, rarity: 'excl', body: 'hatch', color: '#3b1d5e' },
  { id: 'polo', name: 'VW Polo 5 GT 1.4 TSI', hp: 125, price: 11000, chance: 1, rarity: 'excl', body: 'sedan', color: '#e2e8f0' },
  { id: 'mazda3', name: 'Mazda 3 BK 2.0 Sport', hp: 150, price: 7500, chance: 1, rarity: 'excl', body: 'hatch', color: '#ef4444' },

  // Легенды (2.5% суммарно)
  { id: 'r34', name: 'Nissan Skyline GT-R R34', hp: 280, price: 95000, chance: 0.5, rarity: 'legend', body: 'coupe', color: '#2563eb' },
  { id: 'f90', name: 'BMW M5 F90', hp: 600, price: 85000, chance: 1, rarity: 'legend', body: 'sedan', color: '#1d4ed8' },
  { id: 'e46m3', name: 'BMW M3 E46', hp: 343, price: 42000, chance: 1, rarity: 'legend', body: 'coupe', color: '#eab308' },

  // Эпические (6.5% суммарно)
  { id: 'e70', name: 'BMW X5 E70 3.0d', hp: 235, price: 24000, chance: 2, rarity: 'epic', body: 'suv', color: '#1e293b' },
  { id: 'tt', name: 'Audi TT 8J 2.0 TFSI', hp: 211, price: 18500, chance: 2, rarity: 'epic', body: 'coupe', color: '#cbd5e1' },
  { id: 'wrx', name: 'Subaru Impreza WRX STI', hp: 300, price: 26000, chance: 1.5, rarity: 'epic', body: 'sedan', color: '#2563eb' },
  { id: 'mark2', name: 'Toyota Mark II JZX100', hp: 280, price: 19000, chance: 1, rarity: 'epic', body: 'sedan', color: '#f8fafc' },

  // Редкие (20% суммарно)
  { id: 'e46', name: 'BMW E46 325i (M54)', hp: 192, price: 12000, chance: 4, rarity: 'rare', body: 'sedan', color: '#334155' },
  { id: 'e39', name: 'BMW E39 530i', hp: 231, price: 13500, chance: 3, rarity: 'rare', body: 'sedan', color: '#0f172a' },
  { id: 'civic', name: 'Honda Civic Type R', hp: 201, price: 16500, chance: 3, rarity: 'rare', body: 'hatch', color: '#dc2626' },
  { id: 'gti', name: 'VW Golf 6 GTI', hp: 211, price: 14500, chance: 3, rarity: 'rare', body: 'hatch', color: '#e2e8f0' },
  { id: 'a5rs', name: 'Skoda Octavia A5 1.8 TSI', hp: 152, price: 9200, chance: 4, rarity: 'rare', body: 'sedan', color: '#64748b' },
  { id: 'accord', name: 'Honda Accord VIII 2.4', hp: 201, price: 13000, chance: 3, rarity: 'rare', body: 'sedan', color: '#94a3b8' },

  // Обычные (68% суммарно)
  { id: 'priora', name: 'Lada Priora', hp: 98, price: 3200, chance: 12, rarity: 'common', body: 'sedan', color: '#e2e8f0' },
  { id: '2114', name: 'Lada 2114 (Четырка)', hp: 81, price: 2400, chance: 12, rarity: 'common', body: 'hatch', color: '#475569' },
  { id: 'vesta', name: 'Lada Vesta', hp: 106, price: 6800, chance: 9, rarity: 'common', body: 'sedan', color: '#b91c1c' },
  { id: 'focus', name: 'Ford Focus 2', hp: 115, price: 5500, chance: 9, rarity: 'common', body: 'hatch', color: '#3b82f6' },
  { id: 'lancer', name: 'Mitsubishi Lancer X', hp: 143, price: 7200, chance: 7, rarity: 'common', body: 'sedan', color: '#1e293b' },
  { id: 'rio', name: 'Kia Rio III', hp: 123, price: 7800, chance: 7, rarity: 'common', body: 'sedan', color: '#cbd5e1' },
  { id: 'camry', name: 'Toyota Camry XV40', hp: 167, price: 9800, chance: 6, rarity: 'common', body: 'sedan', color: '#0f172a' },
  { id: 'logan', name: 'Renault Logan', hp: 82, price: 3600, chance: 6, rarity: 'common', body: 'sedan', color: '#64748b' }
];

export function carSVG(car) {
  const shapes = {
    sedan: `<path d="M18 58 L26 42 L48 38 L78 24 L132 24 L158 40 L182 44 L188 58 Z" fill="${car.color}" stroke="#ffffff33" stroke-width="2"/>`,
    hatch: `<path d="M22 58 L28 38 L46 24 L118 24 L148 40 L178 44 L184 58 Z" fill="${car.color}" stroke="#ffffff33" stroke-width="2"/>`,
    coupe: `<path d="M16 58 L28 42 L56 38 L88 26 L130 28 L164 42 L188 46 L190 58 Z" fill="${car.color}" stroke="#ffffff33" stroke-width="2"/>`,
    suv:   `<path d="M20 58 L24 34 L40 20 L132 20 L160 36 L184 40 L186 58 Z" fill="${car.color}" stroke="#ffffff33" stroke-width="2"/>`
  };
  return `<svg viewBox="0 0 210 80" width="100%" height="100%">
    ${shapes[car.body] || shapes.sedan}
    <circle cx="54" cy="59" r="13" fill="#0b0f17" stroke="#94a3b8" stroke-width="3"/>
    <circle cx="152" cy="59" r="13" fill="#0b0f17" stroke="#94a3b8" stroke-width="3"/>
    <rect x="64" y="29" width="52" height="11" rx="3" fill="#0b0f17aa"/>
  </svg>`;
}
