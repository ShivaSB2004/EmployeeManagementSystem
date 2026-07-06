import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { employeeService } from '../services/employeeService';
import { buildEmployeeFormData } from '../utils/helpers';
import EmployeeForm from '../components/EmployeeForm';
import { useLoading } from '../hooks/useLoading';

const AddEmployee = () => {
  const navigate = useNavigate();
  const { loading, withLoading } = useLoading();

  const handleSubmit = async (data, profileImage) => {
    try {
      await withLoading(async () => {
        const formData = buildEmployeeFormData(data, profileImage);
        await employeeService.create(formData);
        toast.success('Employee created successfully');
        navigate('/employees');
      });
    } catch {
      // handled by interceptor
    }
  };

  return (
    <div>
      <h4 className="mb-4 fw-bold">Add Employee</h4>
      <div className="card">
        <div className="card-body">
          <EmployeeForm onSubmit={handleSubmit} loading={loading} submitLabel="Create Employee" />
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;
