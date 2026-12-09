import { useState } from 'react';

import './colorBtn.css';

function ColorBtn() {
    const [darkModeState, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');

    if (darkModeState) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    function toggleDarkMode() {
        setDarkMode(!darkModeState);
        localStorage.setItem('darkMode', !darkModeState);

        const darkModeToggle = document.getElementById('dark-mode-toggle');
        darkModeToggle.textContent = darkModeToggle.textContent === 'Dark Mode'
            ? 'Light Mode'
            : 'Dark Mode';
    }

    return (
        <button className="primary" id="dark-mode-toggle" onClick={toggleDarkMode}>
            {darkModeState ? 'Light Mode' : 'Dark Mode'}
        </button>
    )
}

export default ColorBtn;