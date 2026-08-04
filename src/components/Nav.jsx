import { Link, useLocation } from 'react-router-dom'
import './Nav.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About & Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/misc', label: 'Misc' },
]

export default function Nav() {
  const { pathname } = useLocation()
  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">HD<span>.</span></Link>
      <ul className="nav-links">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className={pathname === to ? 'active' : ''}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
