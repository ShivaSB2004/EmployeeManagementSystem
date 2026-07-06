import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { departmentService } from '../services/employeeService';
import { getProfileImageUrl } from '../utils/helpers';

const EmployeeForm = ({ defaultValues, onSubmit, loading, submitLabel = 'Save' }) => {
  const [departments, setDepartments] = useState([]);
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(defaultValues?.profileImage ? getProfileImageUrl(defaultValues.profileImage) : null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({ defaultValues });

  useEffect(() => {
    departmentService.getAll().then((res) => setDepartments(res.data.data));
  }, []);

  useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleFormSubmit = (data) => {
    onSubmit({ ...data, departmentId: Number(data.departmentId), salary: Number(data.salary) }, profileImage);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="row g-3">
        <div className="col-md-3 text-center">
          <div className="mb-3">
            {preview ? (
              <img src={preview} alt="Profile" className="profile-image mb-2" />
            ) : (
              <div className="profile-image bg-light d-flex align-items-center justify-content-center mx-auto mb-2">
                <i className="bi bi-person fs-1 text-muted" />
              </div>
            )}
            <input type="file" className="form-control form-control-sm" accept="image/*" onChange={handleImageChange} />
          </div>
        </div>
        <div className="col-md-9">
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Employee Code *</label>
              <input className={`form-control ${errors.employeeCode ? 'is-invalid' : ''}`} {...register('employeeCode', { required: 'Required' })} />
              {errors.employeeCode && <div className="invalid-feedback">{errors.employeeCode.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">First Name *</label>
              <input className={`form-control ${errors.firstName ? 'is-invalid' : ''}`} {...register('firstName', { required: 'Required' })} />
              {errors.firstName && <div className="invalid-feedback">{errors.firstName.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Last Name *</label>
              <input className={`form-control ${errors.lastName ? 'is-invalid' : ''}`} {...register('lastName', { required: 'Required' })} />
              {errors.lastName && <div className="invalid-feedback">{errors.lastName.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Gender</label>
              <select className="form-select" {...register('gender')}>
                <option value="">Select</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Email *</label>
              <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })} />
              {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Phone</label>
              <input className={`form-control ${errors.phone ? 'is-invalid' : ''}`} {...register('phone', { pattern: { value: /^[0-9]{10,15}$/, message: '10-15 digits required' } })} />
              {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Date of Birth</label>
              <input type="date" className="form-control" {...register('dateOfBirth')} />
            </div>
            <div className="col-md-4">
              <label className="form-label">Department *</label>
              <select className={`form-select ${errors.departmentId ? 'is-invalid' : ''}`} {...register('departmentId', { required: 'Required' })}>
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>{d.departmentName}</option>
                ))}
              </select>
              {errors.departmentId && <div className="invalid-feedback">{errors.departmentId.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Designation *</label>
              <input className={`form-control ${errors.designation ? 'is-invalid' : ''}`} {...register('designation', { required: 'Required' })} />
              {errors.designation && <div className="invalid-feedback">{errors.designation.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Salary *</label>
              <input type="number" step="0.01" className={`form-control ${errors.salary ? 'is-invalid' : ''}`} {...register('salary', { required: 'Required', min: { value: 1, message: 'Must be positive' } })} />
              {errors.salary && <div className="invalid-feedback">{errors.salary.message}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Joining Date</label>
              <input type="date" className="form-control" {...register('joiningDate')} />
            </div>
            <div className="col-md-4">
              <label className="form-label">Status</label>
              <select className="form-select" {...register('status')}>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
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
        </div>
      </div>
      <div className="mt-4">
        <button type="submit" className="btn btn-primary px-4" disabled={loading}>
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
