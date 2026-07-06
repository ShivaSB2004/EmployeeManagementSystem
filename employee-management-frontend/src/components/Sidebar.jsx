import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ show, onClose }) => {
  const { isAdmin } = useAuth();

  const adminLinks = [
    { to: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { to: '/employees', icon: 'bi-people', label: 'Employees' },
    { to: '/employees/add', icon: 'bi-person-plus', label: 'Add Employee' },
    { to: '/departments', icon: 'bi-building', label: 'Departments' },
  ];

  const employeeLinks = [
    { to: '/profile', icon: 'bi-person-circle', label: 'My Profile' },
    { to: '/change-password', icon: 'bi-key', label: 'Change Password' },
  ];

  const links = isAdmin() ? adminLinks : employeeLinks;

  return (
    <aside className={`sidebar ${show ? 'show' : ''}`}>
      <div className="sidebar-brand">
        <i className="bi bi-briefcase-fill me-2" />
        EMS Portal
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <i className={`bi ${link.icon}`} />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
