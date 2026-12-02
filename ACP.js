

// contact form. Check each field, then open the visitor's email app
const MY_EMAIL = 'your.email@example.com';   // change this to an address an adult agrees to show
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const nameOk = nameBox.value.trim().length >= 2;
  const emailOk = emailBox.value.includes('@');
  const messageOk = messageBox.value.trim().length >= 10;
  nameBox.classList.toggle('is-invalid', !nameOk);
  emailBox.classList.toggle('is-invalid', !emailOk);
  messageBox.classList.toggle('is-invalid', !messageOk);
  if (nameOk && emailOk && messageOk) {
    const subject = 'Portfolio message from ' + nameBox.value.trim();
    const body = messageBox.value.trim() + '\n\nFrom: ' + emailBox.value.trim();
    window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    form.reset();
  }
});

// greeting that depends on the time of day
const hour = new Date().getHours();
let greeting = 'Good evening';
if (hour < 12) greeting = 'Good morning';
else if (hour < 18) greeting = 'Good afternoon';
document.getElementById('greeting').textContent = greeting + ', welcome to my portfolio';

// footer year
document.getElementById('year').textContent = new Date().getFullYear();
