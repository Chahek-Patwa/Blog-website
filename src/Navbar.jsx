import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        The<span>Ink</span>
      </Link>
      <ul className="navbar-links">
        <li><Link to="/" className="nav-link">Stories</Link></li>
        {user ? (
          <>
            <li><Link to="/create" className="nav-link">Write</Link></li>
            <li>
              <button className="nav-btn-ghost" onClick={handleLogout}>
                Sign Out
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login" className="nav-link">Sign In</Link></li>
            <li><Link to="/register" className="nav-btn">Get Started</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}
