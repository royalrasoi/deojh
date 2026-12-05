const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Menu category filters
const tabs = document.querySelectorAll('.menu-tab');
const dishes = document.querySelectorAll('.dish-card');
tabs.forEach(tab => tab.addEventListener('click', () => {
  const category = tab.dataset.category;
  tabs.forEach(item => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
  });
  dishes.forEach(dish => dish.classList.toggle('hidden', category !== 'all' && dish.dataset.category !== category));
}));

// Keep reservation date from being set in the past.
const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
dateInput.min = localToday;
dateInput.value = localToday;

// Front-end reservation confirmation. Connect a backend/service for real booking.
const bookingForm = document.getElementById('booking-form');
const success = document.getElementById('form-success');
bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const data = new FormData(bookingForm);
  const guestName = String(data.get('name')).trim();
  success.textContent = `Thank you, ${guestName}! Your reservation request is ready. Please connect this form to your restaurant's booking service to receive it.`;
  success.classList.add('show');
  success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
document.getElementById('year').textContent = new Date().getFullYear();
