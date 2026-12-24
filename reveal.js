import { carSVG, RARITIES } from './cars.js';
import { haptic } from './engine.js';

export function createRevealController(containerEl, onStateChange) {
  let step = 'idle'; // idle | spinning | tarp_full | tarp_half | revealed
  let currentCar = null;

  function render() {
    if (step === 'idle' || !currentCar) {
      containerEl.innerHTML = `<div class="stage-empty">Нажми «Крутить кейс», чтобы выкатить тачку</div>`;
      return;
    }
    const r = RARITIES[currentCar.rarity];
    const tarpClass = step === 'tarp_full' ? 'tarp-full' : step === 'tarp_half' ? 'tarp-half' : 'tarp-gone';
    const hint = step === 'tarp_full'
      ? 'Тапни, чтобы сдёрнуть тент наполовину'
      : step === 'tarp_half'
      ? 'Ещё тап — показать тачку полностью!'
      : `${r.label} · ${currentCar.hp} л.с. · $${currentCar.price.toLocaleString('ru-RU')}`;

    containerEl.innerHTML = `
      <div class="stage-card" style="border-color:${step === 'revealed' ? r.color : '#263042'}">
        <div class="car-wrap">
          <div class="car-layer">${carSVG(currentCar)}</div>
          <div class="tarp-layer ${tarpClass}"></div>
        </div>
        <div class="stage-title">${step === 'revealed' ? currentCar.name : '???'}</div>
        <div class="stage-hint">${hint}</div>
      </div>`;
  }

  containerEl.addEventListener('click', () => {
    if (step === 'tarp_full') { step = 'tarp_half'; haptic('medium'); render(); onStateChange(step); }
    else if (step === 'tarp_half') { step = 'revealed'; haptic('heavy'); render(); onStateChange(step); }
  });

  return {
    startSpin(car) {
      currentCar = car;
      step = 'tarp_full';
      haptic('light');
      render();
      onStateChange(step);
    },
    reset() { step = 'idle'; render(); },
    getStep: () => step
  };
}
