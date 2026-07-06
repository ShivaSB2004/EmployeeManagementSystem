import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-custom d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-link d-md-none text-dark p-0" onClick={onToggleSidebar}>
          <i className="bi bi-list fs-4" />
        </button>
        <span className="fw-semibold d-none d-md-inline">Employee Management System</span>
      </div>
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-outline-secondary btn-sm" onClick={toggleDarkMode} title="Toggle Dark Mode">
          <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon'}`} />
        </button>
        <span className="text-muted small d-none d-sm-inline">
          <i className="bi bi-person-circle me-1" />
          {user?.username}
          <span className="badge bg-primary ms-2">{user?.role}</span>
        </span>
        <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-1" />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
