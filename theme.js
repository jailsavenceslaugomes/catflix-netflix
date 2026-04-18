const btn = document.getElementById('toggle-theme');
const body = document.body;

btn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
});