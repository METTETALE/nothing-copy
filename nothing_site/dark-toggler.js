
const darkModeToggle = document.getElementById('dark-mode-toggle');

darkModeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');

    darkModeToggle.textContent = darkModeToggle.textContent === 'Dark Mode'
        ? 'Light Mode'
        : 'Dark Mode';
});