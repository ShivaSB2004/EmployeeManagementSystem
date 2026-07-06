import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { employeeService } from '../services/employeeService';
import { formatDate, formatCurrency, getProfileImageUrl } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const response = await employeeService.getMyProfile();
      setEmployee(response.data.data);
      reset(response.data.data);
    } catch {
      toast.error('Profile not linked to an employee record');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProfile(); }, [reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('profile', new Blob([JSON.stringify(data)], { type: 'application/json' }));
      if (profileImage) formData.append('profileImage', profileImage);
      const response = await employeeService.updateMyProfile(formData);
      setEmployee(response.data.data);
      setEditing(false);
      setProfileImage(null);
      setPreview(null);
      toast.success('Profile updated successfully');
    } catch {
      // handled by interceptor
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (!employee) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-person-x fs-1 text-muted" />
        <h5 className="mt-3">No employee profile linked</h5>
        <p className="text-muted">Your user account is not associated with an employee record.</p>
      </div>
    );
  }

  const imageUrl = preview || (employee.profileImage ? getProfileImageUrl(employee.profileImage) : null);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">My Profile</h4>
        <div className="d-flex gap-2">
          {!editing && (
            <button className="btn btn-outline-primary btn-sm" onClick={() => setEditing(true)}>
              <i className="bi bi-pencil me-1" />Edit Profile
            </button>
          )}
          <Link to="/change-password" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-key me-1" />Change Password
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          {editing ? (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="text-center mb-4">
                {imageUrl ? (
                  <img src={imageUrl} alt="" className="profile-image mb-2" />
                ) : (
                  <div className="profile-image bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-2 fs-1">
                    {employee.firstName?.[0]}{employee.lastName?.[0]}
                  </div>
                )}
                <input type="file" className="form-control form-control-sm mx-auto" style={{ maxWidth: 250 }} accept="image/*" onChange={handleImageChange} />
              </div>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">First Name</label>
                  <input className="form-control" {...register('firstName')} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Last Name</label>
                  <input className="form-control" {...register('lastName')} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} {...register('email', { pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })} />
                  {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                </div>
                <div className="col-md-6">
                  <label className="form-label">Phone</label>
                  <input className={`form-control ${errors.phone ? 'is-invalid' : ''}`} {...register('phone', { pattern: { value: /^[0-9]{10,15}$/, message: '10-15 digits' } })} />
                  {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
                </div>
                <div className="col-md-6">
                  <label className="form-label">Date of Birth</label>
                  <input type="date" className="form-control" {...register('dateOfBirth')} />
                </div>
                <div className="col-12">
                  <label className="form-label">Address</label>
                  <input className="form-control" {...register('address')} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">City</label>
                  <input className="form-control" {...register('city')} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">State</label>
                  <input className="form-control" {...register('state')} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Country</label>
                  <input className="form-control" {...register('country')} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Pincode</label>
                  <input className="form-control" {...register('pincode')} />
                </div>
              </div>
              <div className="mt-4 d-flex gap-2">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => { setEditing(false); reset(employee); }}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="text-center mb-4">
                {imageUrl ? (
                  <img src={imageUrl} alt="" className="profile-image" />
                ) : (
                  <div className="profile-image bg-primary text-white d-flex align-items-center justify-content-center mx-auto fs-1">
                    {employee.firstName?.[0]}{employee.lastName?.[0]}
                  </div>
                )}
                <h5 className="mt-3">{employee.firstName} {employee.lastName}</h5>
                <p className="text-muted">{employee.designation}</p>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <p><strong>Employee Code:</strong> {employee.employeeCode}</p>
                  <p><strong>Email:</strong> {employee.email}</p>
                  <p><strong>Phone:</strong> {employee.phone || '-'}</p>
                  <p><strong>Department:</strong> {employee.departmentName || '-'}</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Salary:</strong> {formatCurrency(employee.salary)}</p>
                  <p><strong>Joining Date:</strong> {formatDate(employee.joiningDate)}</p>
                  <p><strong>Status:</strong> {employee.status}</p>
                  <p><strong>Location:</strong> {[employee.city, employee.state, employee.country].filter(Boolean).join(', ') || '-'}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
