import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { employeeService } from '../services/employeeService';
import { formatDate, formatCurrency, getProfileImageUrl } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const EmployeeDetails = () => {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    employeeService.getById(id)
      .then((res) => setEmployee(res.data.data))
      .catch(() => toast.error('Failed to load employee details'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!employee) return <div className="text-center py-5">Employee not found</div>;

  const DetailRow = ({ label, value }) => (
    <div className="row mb-2">
      <div className="col-sm-4 text-muted">{label}</div>
      <div className="col-sm-8 fw-medium">{value || '-'}</div>
    </div>
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Employee Details</h4>
        {isAdmin() && (
          <Link to={`/employees/edit/${id}`} className="btn btn-primary btn-sm">
            <i className="bi bi-pencil me-1" />Edit
          </Link>
        )}
      </div>
      <div className="card">
        <div className="card-body">
          <div className="text-center mb-4">
            {employee.profileImage ? (
              <img src={getProfileImageUrl(employee.profileImage)} alt="" className="profile-image" />
            ) : (
              <div className="profile-image bg-primary text-white d-flex align-items-center justify-content-center mx-auto fs-1">
                {employee.firstName?.[0]}{employee.lastName?.[0]}
              </div>
            )}
            <h5 className="mt-3 mb-1">{employee.firstName} {employee.lastName}</h5>
            <span className={`badge ${employee.status === 'ACTIVE' ? 'badge-active' : 'badge-inactive'}`}>
              {employee.status}
            </span>
          </div>
          <hr />
          <div className="row">
            <div className="col-md-6">
              <DetailRow label="Employee Code" value={employee.employeeCode} />
              <DetailRow label="Email" value={employee.email} />
              <DetailRow label="Phone" value={employee.phone} />
              <DetailRow label="Gender" value={employee.gender} />
              <DetailRow label="Date of Birth" value={formatDate(employee.dateOfBirth)} />
              <DetailRow label="Department" value={employee.departmentName} />
              <DetailRow label="Designation" value={employee.designation} />
            </div>
            <div className="col-md-6">
              <DetailRow label="Salary" value={formatCurrency(employee.salary)} />
              <DetailRow label="Joining Date" value={formatDate(employee.joiningDate)} />
              <DetailRow label="Address" value={employee.address} />
              <DetailRow label="City" value={employee.city} />
              <DetailRow label="State" value={employee.state} />
              <DetailRow label="Country" value={employee.country} />
              <DetailRow label="Pincode" value={employee.pincode} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
