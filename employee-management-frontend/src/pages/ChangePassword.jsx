import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { authService } from '../services/employeeService';
import { useLoading } from '../hooks/useLoading';

const ChangePassword = () => {
  const { loading, withLoading } = useLoading();
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await withLoading(async () => {
        await authService.changePassword({
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        });
        toast.success('Password changed successfully');
        reset();
      });
    } catch {
      // handled
    }
  };

  return (
    <div>
      <h4 className="mb-4 fw-bold">Change Password</h4>
      <div className="card" style={{ maxWidth: '500px' }}>
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                className={`form-control ${errors.currentPassword ? 'is-invalid' : ''}`}
                {...register('currentPassword', { required: 'Required' })}
              />
              {errors.currentPassword && <div className="invalid-feedback">{errors.currentPassword.message}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className={`form-control ${errors.newPassword ? 'is-invalid' : ''}`}
                {...register('newPassword', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })}
              />
              {errors.newPassword && <div className="invalid-feedback">{errors.newPassword.message}</div>}
            </div>
            <div className="mb-4">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                {...register('confirmPassword', {
                  required: 'Required',
                  validate: (val) => val === watch('newPassword') || 'Passwords do not match',
                })}
              />
              {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword.message}</div>}
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
