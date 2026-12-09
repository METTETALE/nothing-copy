import { NavLink } from "react-router";

import ColorBtn from './colorBtn';

import './header.css';

function Header() {
    return (
        <>
            <ColorBtn />
            <header className="bg-primary mx-auto">
                <img alt="Nothing Logo" className="header-logo" id="logo" />
                <nav className="flex items-center justify-end gap-1">
                    <NavLink to="/products/audio">
                        AUDIO
                    </NavLink>
                    <NavLink to="/products/téléphones">
                        SMARTPHONES
                    </NavLink>
                    <NavLink to="/products/montres">
                        MONTRES
                    </NavLink>
                    <NavLink to="/products/cmf">
                        CMF
                    </NavLink>
                    <NavLink >
                        COMMUNITY
                    </NavLink>
                    <NavLink >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"
                            className="xl:size-3.5 min-[1400px]:size-4">
                            <path
                                d="M7 3C7 3.55228 6.55228 4 6 4C5.44772 4 5 3.55228 5 3C5 2.44772 5.44772 2 6 2C6.55228 2 7 2.44772 7 3Z"
                                fill="currentColor"></path>
                            <path
                                d="M9 1C9 1.55228 8.55228 2 8 2C7.44772 2 7 1.55228 7 1C7 0.447715 7.44772 0 8 0C8.55228 0 9 0.447715 9 1Z"
                                fill="currentColor"></path>
                            <path
                                d="M11 3C11 3.55228 10.5523 4 10 4C9.44772 4 9 3.55228 9 3C9 2.44772 9.44772 2 10 2C10.5523 2 11 2.44772 11 3Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 5C2 5.55228 1.55228 6 1 6C0.447715 6 0 5.55228 0 5C0 4.44772 0.447715 4 1 4C1.55228 4 2 4.44772 2 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M4 5C4 5.55228 3.55228 6 3 6C2.44772 6 2 5.55228 2 5C2 4.44772 2.44772 4 3 4C3.55228 4 4 4.44772 4 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M6 5C6 5.55228 5.55228 6 5 6C4.44772 6 4 5.55228 4 5C4 4.44772 4.44772 4 5 4C5.55228 4 6 4.44772 6 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M8 5C8 5.55228 7.55228 6 7 6C6.44772 6 6 5.55228 6 5C6 4.44772 6.44772 4 7 4C7.55228 4 8 4.44772 8 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 7C16 7.55228 15.5523 8 15 8C14.4477 8 14 7.55228 14 7C14 6.44772 14.4477 6 15 6C15.5523 6 16 6.44772 16 7Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 7C2 7.55228 1.55228 8 1 8C0.447715 8 0 7.55228 0 7C0 6.44772 0.447715 6 1 6C1.55228 6 2 6.44772 2 7Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 5C16 5.55228 15.5523 6 15 6C14.4477 6 14 5.55228 14 5C14 4.44772 14.4477 4 15 4C15.5523 4 16 4.44772 16 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M14 5C14 5.55228 13.5523 6 13 6C12.4477 6 12 5.55228 12 5C12 4.44772 12.4477 4 13 4C13.5523 4 14 4.44772 14 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M12 5C12 5.55228 11.5523 6 11 6C10.4477 6 10 5.55228 10 5C10 4.44772 10.4477 4 11 4C11.5523 4 12 4.44772 12 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M10 5C10 5.55228 9.55228 6 9 6C8.44772 6 8 5.55228 8 5C8 4.44772 8.44772 4 9 4C9.55228 4 10 4.44772 10 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 9C2 9.55228 1.55228 10 1 10C0.447715 10 0 9.55228 0 9C0 8.44772 0.447715 8 1 8C1.55228 8 2 8.44772 2 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 9C16 9.55228 15.5523 10 15 10C14.4477 10 14 9.55228 14 9C14 8.44772 14.4477 8 15 8C15.5523 8 16 8.44772 16 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 11C2 11.5523 1.55228 12 1 12C0.447715 12 0 11.5523 0 11C0 10.4477 0.447715 10 1 10C1.55228 10 2 10.4477 2 11Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 11C16 11.5523 15.5523 12 15 12C14.4477 12 14 11.5523 14 11C14 10.4477 14.4477 10 15 10C15.5523 10 16 10.4477 16 11Z"
                                fill="currentColor"></path>
                            <path
                                d="M4 15C4 15.5523 3.55228 16 3 16C2.44772 16 2 15.5523 2 15C2 14.4477 2.44772 14 3 14C3.55228 14 4 14.4477 4 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M6 15C6 15.5523 5.55228 16 5 16C4.44772 16 4 15.5523 4 15C4 14.4477 4.44772 14 5 14C5.55228 14 6 14.4477 6 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M8 15C8 15.5523 7.55228 16 7 16C6.44772 16 6 15.5523 6 15C6 14.4477 6.44772 14 7 14C7.55228 14 8 14.4477 8 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M10 15C10 15.5523 9.55228 16 9 16C8.44772 16 8 15.5523 8 15C8 14.4477 8.44772 14 9 14C9.55228 14 10 14.4477 10 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M12 15C12 15.5523 11.5523 16 11 16C10.4477 16 10 15.5523 10 15C10 14.4477 10.4477 14 11 14C11.5523 14 12 14.4477 12 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M14 15C14 15.5523 13.5523 16 13 16C12.4477 16 12 15.5523 12 15C12 14.4477 12.4477 14 13 14C13.5523 14 14 14.4477 14 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 13C2 13.5523 1.55228 14 1 14C0.447715 14 0 13.5523 0 13C0 12.4477 0.447715 12 1 12C1.55228 12 2 12.4477 2 13Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 13C16 13.5523 15.5523 14 15 14C14.4477 14 14 13.5523 14 13C14 12.4477 14.4477 12 15 12C15.5523 12 16 12.4477 16 13Z"
                                fill="currentColor"></path>
                        </svg>
                    </NavLink>
                    <NavLink>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"
                            className="xl:size-3.5 min-[1400px]:size-4">
                            <path
                                d="M10 1C10 0.447715 9.55228 0 9 0C8.44772 0 8 0.447715 8 1C8 1.55228 8.44772 2 9 2C9.55228 2 10 1.55228 10 1Z"
                                fill="currentColor"></path>
                            <path
                                d="M12 3C12 2.44772 11.5523 2 11 2C10.4477 2 10 2.44772 10 3C10 3.55228 10.4477 4 11 4C11.5523 4 12 3.55228 12 3Z"
                                fill="currentColor"></path>
                            <path
                                d="M12 9C12 8.44772 11.5523 8 11 8C10.4477 8 10 8.44772 10 9C10 9.55228 10.4477 10 11 10C11.5523 10 12 9.55228 12 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M14 9C14 8.44772 13.5523 8 13 8C12.4477 8 12 8.44772 12 9C12 9.55228 12.4477 10 13 10C13.5523 10 14 9.55228 14 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M10 9C10 8.44772 9.55228 8 9 8C8.44772 8 8 8.44772 8 9C8 9.55228 8.44772 10 9 10C9.55228 10 10 9.55228 10 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M10 5C10 4.44772 9.55228 4 9 4C8.44772 4 8 4.44772 8 5C8 5.55228 8.44772 6 9 6C9.55228 6 10 5.55228 10 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M8 5C8 4.44772 7.55228 4 7 4C6.44772 4 6 4.44772 6 5C6 5.55228 6.44772 6 7 6C7.55228 6 8 5.55228 8 5Z"
                                fill="currentColor"></path>
                            <path
                                d="M6 3C6 2.44772 5.55228 2 5 2C4.44772 2 4 2.44772 4 3C4 3.55228 4.44772 4 5 4C5.55228 4 6 3.55228 6 3Z"
                                fill="currentColor"></path>
                            <path
                                d="M8 1C8 0.447715 7.55228 0 7 0C6.44772 0 6 0.447715 6 1C6 1.55228 6.44772 2 7 2C7.55228 2 8 1.55228 8 1Z"
                                fill="currentColor"></path>
                            <path
                                d="M8 9C8 8.44772 7.55228 8 7 8C6.44772 8 6 8.44772 6 9C6 9.55228 6.44772 10 7 10C7.55228 10 8 9.55228 8 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 11C16 10.4477 15.5523 10 15 10C14.4477 10 14 10.4477 14 11C14 11.5523 14.4477 12 15 12C15.5523 12 16 11.5523 16 11Z"
                                fill="currentColor"></path>
                            <path
                                d="M6 9C6 8.44772 5.55228 8 5 8C4.44772 8 4 8.44772 4 9C4 9.55228 4.44772 10 5 10C5.55228 10 6 9.55228 6 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M4 9C4 8.44772 3.55228 8 3 8C2.44772 8 2 8.44772 2 9C2 9.55228 2.44772 10 3 10C3.55228 10 4 9.55228 4 9Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 11C2 10.4477 1.55228 10 1 10C0.447715 10 0 10.4477 0 11C0 11.5523 0.447715 12 1 12C1.55228 12 2 11.5523 2 11Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 15C2 14.4477 1.55228 14 1 14C0.447715 14 0 14.4477 0 15C0 15.5523 0.447715 16 1 16C1.55228 16 2 15.5523 2 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 15C16 14.4477 15.5523 14 15 14C14.4477 14 14 14.4477 14 15C14 15.5523 14.4477 16 15 16C15.5523 16 16 15.5523 16 15Z"
                                fill="currentColor"></path>
                            <path
                                d="M16 13C16 12.4477 15.5523 12 15 12C14.4477 12 14 12.4477 14 13C14 13.5523 14.4477 14 15 14C15.5523 14 16 13.5523 16 13Z"
                                fill="currentColor"></path>
                            <path
                                d="M2 13C2 12.4477 1.55228 12 1 12C0.447715 12 0 12.4477 0 13C0 13.5523 0.447715 14 1 14C1.55228 14 2 13.5523 2 13Z"
                                fill="currentColor"></path>
                        </svg>
                    </NavLink>
                </nav>
            </header>
        </>
    )
}

export default Header;