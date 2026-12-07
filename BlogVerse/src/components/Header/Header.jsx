import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'
import ThemeToggle from '../ThemeToggle'

function Header() {
    const authStatus = useSelector((state) => state.auth.status)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    const navItems = [
        { name: 'Home', slug: '/', show: true },
        { name: 'All Posts', slug: '/all-posts', show: authStatus },
        { name: 'Add Post', slug: '/add-post', show: authStatus },
        { name: 'Login', slug: '/login', show: !authStatus },
        { name: 'Signup', slug: '/signup', show: !authStatus },
    ]

    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
            setMenuOpen(false)
            navigate('/login')
        })
    }

    const linkClass = ({ isActive }) =>
        `relative whitespace-nowrap px-3 py-2 text-sm font-medium transition
         after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-yellow-300 after:transition-transform after:origin-left
         ${isActive ? 'text-white after:scale-x-100' : 'text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100'}`

    return (
        <header className="sticky top-0 z-50 bg-linear-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                <Link to="/" className="group flex shrink-0 items-center">
                    <span className="text-2xl font-extrabold tracking-tight text-white transition group-hover:scale-105">
                        Blog<span className="text-yellow-300">Verse</span>
                    </span>
                </Link>

                {/* Desktop navigation (lg aur bade screens par) */}
                <nav className="ml-auto hidden items-center gap-1 lg:flex">
                    {navItems.map((item) =>
                        item.show ? (
                            <NavLink key={item.name} to={item.slug} className={linkClass}>
                                {item.name}
                            </NavLink>
                        ) : null
                    )}

                    <div className="ml-6 flex items-center gap-4 pr-2">
                        {authStatus && (
                            <button
                                onClick={logoutHandler}
                                className="whitespace-nowrap rounded-full bg-white px-5 py-2 text-sm font-semibold text-indigo-600 shadow transition hover:scale-105 hover:shadow-md"
                            >
                                Logout
                            </button>
                        )}
                        <ThemeToggle />
                    </div>
                </nav>

                {/* Mobile controls (lg se chhote screens par) */}
                <div className="ml-auto flex items-center gap-2 lg:hidden">
                    <ThemeToggle />
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg p-2 text-white hover:bg-white/20"
                        aria-label="Toggle menu"
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {menuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile dropdown */}
            {menuOpen && (
                <nav className="flex flex-col gap-1 bg-indigo-700/95 px-4 pb-4 lg:hidden">
                    {navItems.map((item) =>
                        item.show ? (
                            <NavLink
                                key={item.name}
                                to={item.slug}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10'}`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ) : null
                    )}

                    {authStatus && (
                        <button
                            onClick={logoutHandler}
                            className="mt-2 w-fit rounded-full bg-white px-5 py-2 text-sm font-semibold text-indigo-600"
                        >
                            Logout
                        </button>
                    )}
                </nav>
            )}
        </header>
    )
}

export default Header