import './DarkBtn.css';
import { useEffect } from 'react';

function DarkBtn() {

    useEffect(() => {
        if (localStorage.getItem('darkMode') === 'true') {
            document.documentElement.classList.add('dark');
            document.getElementById('dark-btn').textContent = 'Light Mode';
        }
    }, []);

    const toggleDarkMode = () => {
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('darkMode', document.documentElement.classList.contains('dark'));
        document.getElementById('dark-btn').textContent = document.documentElement.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
    };

    return (
        <button onClick={toggleDarkMode} id="dark-btn">Dark Mode</button>
    );
}

export default DarkBtn;