
import { Link } from "react-router";
function Header() {
    return (
        <header className="w-full border-b border-gray-200 bg-white">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4" aria-label="Navigation principale">
                <Link to="/" className="text-2xl font-bold tracking-tight text-gray-900">
                    ecoda
                </Link>
                <div className="hidden items-center gap-8 md:flex">
                    <Link to="/" className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900">Accueil</Link>
                    <Link to="/defis" className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900">Mes défis</Link>
                    <Link to="/badges" className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900">Mes badges</Link>
                </div>
            </nav>
        </header>
    )
}

export default Header;