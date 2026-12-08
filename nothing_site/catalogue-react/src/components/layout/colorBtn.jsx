import './colorBtn.css';

if (localStorage.getItem('darkMode') === 'true') {
    document.documentElement.classList.add('dark');
}

function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('darkMode', document.documentElement.classList.contains('dark'));

    const darkModeToggle = document.getElementById('dark-mode-toggle');
    darkModeToggle.textContent = darkModeToggle.textContent === 'Dark Mode'
        ? 'Light Mode'
        : 'Dark Mode';
}

function ColorBtn() {
    return (
        <button className="primary" id="dark-mode-toggle" onClick={toggleDarkMode}>
            {localStorage.getItem('darkMode') === 'true' ? 'Light Mode' : 'Dark Mode'}
        </button>
    )
}

export default ColorBtn;