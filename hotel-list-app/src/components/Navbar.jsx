import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand" to="/">
          Namla Hotels
        </Link>
        <div className="nav-links">
          <NavLink to="/" end>
            Hotels
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
