import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', number: '00', label: 'HOME' },
  { to: '/destination', number: '01', label: 'DESTINATION' },
  { to: '/crew', number: '02', label: 'CREW' },
  { to: '/technology', number: '03', label: 'TECHNOLOGY' },
]

export default function Navbar() {
  const [showNav, setShowNav] = useState(false)

  const closeMenu = () => setShowNav(false)

  return (
    <header className="relative z-40 flex items-center justify-between px-6 py-6 md:pl-10 lg:pt-12">
      <Link to="/" aria-label="Space tourism home" onClick={closeMenu}>
        <img src="/assets/shared/logo.svg" alt="" className="h-10 w-10" />
      </Link>

      <button
        type="button"
        className="z-50 rounded p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:hidden"
        aria-label={showNav ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={showNav}
        aria-controls="primary-navigation"
        onClick={() => setShowNav((open) => !open)}
      >
        <img
          src={showNav ? '/assets/shared/icon-close.svg' : '/assets/shared/icon-hamburger.svg'}
          alt=""
          className="h-5 w-5"
        />
      </button>

      <nav
        id="primary-navigation"
        aria-label="Main navigation"
        className={`fixed right-0 top-0 h-screen w-64 bg-blue-900/95 px-8 pt-28 backdrop-blur-xl transition-transform duration-300 md:static md:h-auto md:w-auto md:translate-x-0 md:bg-white/5 md:px-12 md:py-8 md:pt-8 md:backdrop-blur-lg ${showNav ? 'visible translate-x-0' : 'invisible translate-x-full md:visible md:translate-x-0'}`}
      >
        <ul className="flex flex-col gap-8 md:flex-row md:gap-10">
          {links.map(({ to, number, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block border-b-2 py-2 text-sm tracking-widest text-white transition-colors hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:py-0 md:pb-8 ${isActive ? 'border-white' : 'border-transparent'}`
                }
              >
                <span className="mr-2 font-bold">{number}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
