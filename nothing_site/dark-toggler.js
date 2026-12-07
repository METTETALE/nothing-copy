
const darkModeToggle = document.getElementById('dark-mode-toggle');

darkModeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('dark')) {
        document.body.classList.remove('dark');
        document.body.classList.add('white');
        darkModeToggle.textContent = 'Light Mode';
    } else {
        document.body.classList.remove('white');
        document.body.classList.add('dark');
        darkModeToggle.textContent = 'Dark Mode';
    }
});