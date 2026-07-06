import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/employeeService';
import LoadingSpinner from '../components/LoadingSpinner';
import { useLoading } from '../hooks/useLoading';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { loading, withLoading } = useLoading();
  const { register, handleSubmit, formState: { errors } } = useForm();

  if (isAuthenticated()) {
    navigate('/dashboard');
    return null;
  }

  const onSubmit = async (data) => {
    try {
      await withLoading(async () => {
        const response = await authService.login(data);
        const authData = response.data.data;
        login(authData);
        toast.success('Login successful!');
        navigate(authData.role === 'ADMIN' ? '/dashboard' : '/profile');
      });
    } catch {
      // Error handled by interceptor
    }
  };

  return (
    <div className="login-page">
      {loading && <LoadingSpinner fullScreen />}
      <div className="card login-card">
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <i className="bi bi-briefcase-fill text-primary" style={{ fontSize: '3rem' }} />
            <h3 className="mt-2 fw-bold">Employee Management</h3>
            <p className="text-muted">Sign in to your account</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                placeholder="Enter username"
                {...register('username', { required: 'Username is required' })}
              />
              {errors.username && <div className="invalid-feedback">{errors.username.message}</div>}
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Enter password"
                {...register('password', { required: 'Password is required' })}
              />
              {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <div className="mt-4 p-3 bg-light rounded small">
            <strong>Demo Credentials:</strong>
            <br />Admin: admin / admin123
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
