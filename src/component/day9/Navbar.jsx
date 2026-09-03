import { NavLink } from 'react-router-dom'

// NavLink = Vue Router na <router-link> jevu j.
// Farak etlo j: NavLink potani-mele "active" class aapi de che jyare
// e link ni route current URL sathe match thay — Vue Router ma pan
// router-link-active class automatic add thay che, e j pattern.
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Student Directory</div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/students" className={({ isActive }) => (isActive ? 'active' : '')}>
            Students
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
