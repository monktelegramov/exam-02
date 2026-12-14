// Бургер-меню для мобильных устройств
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

// Подстановка выбранного курса из URL (?course=...) на странице signup.html
const params = new URLSearchParams(window.location.search);
const selectedCourse = params.get('course');
const courseSelect = document.getElementById('courseSelect');

if (selectedCourse && courseSelect) {
  courseSelect.value = selectedCourse;
}

// Обработка отправки формы записи
const signupForm = document.getElementById('signupForm');
const formStatus = document.getElementById('formStatus');

if (signupForm && formStatus) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fio = document.getElementById('fio').value.trim();
    const course = courseSelect.value;
    formStatus.textContent = `Спасибо, ${fio}! Заявка на курс «${course}» успешно принята.`;
    signupForm.reset();
  });
}