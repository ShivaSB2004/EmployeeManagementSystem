import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { employeeService } from '../services/employeeService';
import { buildEmployeeFormData } from '../utils/helpers';
import EmployeeForm from '../components/EmployeeForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { useLoading } from '../hooks/useLoading';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const { loading, withLoading } = useLoading();

  useEffect(() => {
    employeeService.getById(id)
      .then((res) => setEmployee(res.data.data))
      .catch(() => toast.error('Failed to load employee'))
      .finally(() => setFetchLoading(false));
  }, [id]);

  const handleSubmit = async (data, profileImage) => {
    try {
      await withLoading(async () => {
        const formData = buildEmployeeFormData(data, profileImage);
        await employeeService.update(id, formData);
        toast.success('Employee updated successfully');
        navigate('/employees');
      });
    } catch {
      // handled by interceptor
    }
  };

  if (fetchLoading) return <LoadingSpinner />;

  const defaultValues = employee ? {
    ...employee,
    departmentId: employee.departmentId,
    status: employee.status || 'ACTIVE',
  } : {};

  return (
    <div>
      <h4 className="mb-4 fw-bold">Edit Employee</h4>
      <div className="card">
        <div className="card-body">
          <EmployeeForm
            defaultValues={defaultValues}
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Update Employee"
          />
        </div>
      </div>
    </div>
  );
};

export default EditEmployee;
