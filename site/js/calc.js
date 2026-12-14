const PRICE = { 45: 1100, 60: 1400, 90: 1900 }; // ₽ за занятие
const TARIFF = { value: 1, comfort: 1.35, power: 1.8 };

function calc() {
  const durEl = document.querySelector('#duration');
  const countEl = document.querySelector('#count');
  const tariffEl = document.querySelector('input[name="tariff"]:checked');
  const totalEl = document.querySelector('#total');

  if (!durEl || !countEl || !tariffEl || !totalEl) return;

  const dur = +durEl.value;
  const count = +countEl.value || 0;
  const tariff = tariffEl.value;
  const total = Math.round(PRICE[dur] * count * TARIFF[tariff]);

  totalEl.textContent = new Intl.NumberFormat('ru-RU').format(total) + ' ₽';
}

document.querySelectorAll('#duration, #count, input[name="tariff"]')
  .forEach(el => el.addEventListener('input', calc));

calc(); // пересчёт сразу при загрузке