const tipButton = document.getElementById('tipButton');
const tipText = document.getElementById('tipText');
const form = document.querySelector('form');
const formMessage = document.getElementById('formMessage');

if (tipButton && tipText) {
  tipButton.addEventListener('click', function () {
    tipText.classList.toggle('hidden');
  });
}

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    formMessage.textContent = 'Form submitted. Thanks for sharing your plant choice.';
  });
}
