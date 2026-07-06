import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="not-found-page">
    <div>
      <h1 className="display-1 fw-bold text-primary">404</h1>
      <h3 className="mb-3">Page Not Found</h3>
      <p className="text-muted mb-4">The page you are looking for doesn't exist or has been moved.</p>
      <Link to="/dashboard" className="btn btn-primary">
        <i className="bi bi-house me-2" />Go to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFound;
