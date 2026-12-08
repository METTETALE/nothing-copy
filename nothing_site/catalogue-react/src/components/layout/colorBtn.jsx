import './colorBtn.css';

function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');

    const darkModeToggle = document.getElementById('dark-mode-toggle');
    darkModeToggle.textContent = darkModeToggle.textContent === 'Dark Mode'
        ? 'Light Mode'
        : 'Dark Mode';
}

function ColorBtn() {
    return (
        <button className="primary" id="dark-mode-toggle" onClick={toggleDarkMode}>Dark Mode</button>
    )
}

export default ColorBtn;