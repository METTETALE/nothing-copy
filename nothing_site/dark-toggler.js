
const darkModeToggle = document.getElementById('dark-mode-toggle');

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('white');

    darkModeToggle.textContent = darkModeToggle.textContent === 'Dark Mode'
        ? 'Light Mode'
        : 'Dark Mode';
});