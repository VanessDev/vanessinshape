import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar-glass">
      <div className="nav-logo">Vaness in Shape</div>

      <div className="nav-links">
        <NavLink to="/" end>Board</NavLink>
        <NavLink to="/weight">Pesée</NavLink>
        <NavLink to="/prolife">Profil</NavLink>
        <NavLink to="/login">Login</NavLink>
      </div>
    </nav>
  );
}

