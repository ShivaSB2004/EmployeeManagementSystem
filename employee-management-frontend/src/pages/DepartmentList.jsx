import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { departmentService } from '../services/employeeService';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDialog from '../components/ConfirmDialog';

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editDept, setEditDept] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchDepartments = async (search = '') => {
    setLoading(true);
    try {
      const response = search
        ? await departmentService.search(search)
        : await departmentService.getAll();
      setDepartments(response.data.data);
    } catch {
      toast.error('Failed to load departments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDepartments(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDepartments(keyword);
  };

  const openAddForm = () => {
    setEditDept(null);
    reset({ departmentName: '', departmentCode: '', managerName: '', location: '' });
    setShowForm(true);
  };

  const openEditForm = (dept) => {
    setEditDept(dept);
    reset(dept);
    setShowForm(true);
  };

  const onSubmit = async (data) => {
    setFormLoading(true);
    try {
      if (editDept) {
        await departmentService.update(editDept.id, data);
        toast.success('Department updated');
      } else {
        await departmentService.create(data);
        toast.success('Department created');
      }
      setShowForm(false);
      fetchDepartments();
    } catch {
      // handled
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    setFormLoading(true);
    try {
      await departmentService.delete(deleteId);
      toast.success('Department deleted');
      setDeleteId(null);
      fetchDepartments();
    } catch {
      // handled
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Departments</h4>
        <button className="btn btn-primary btn-sm" onClick={openAddForm}>
          <i className="bi bi-plus-lg me-1" />Add Department
        </button>
      </div>

      <div className="card mb-3">
        <div className="card-body">
          <form onSubmit={handleSearch} className="row g-2">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Search departments..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <button type="submit" className="btn btn-primary w-100">
                <i className="bi bi-search me-1" />Search
              </button>
            </div>
          </form>
        </div>
      </div>

      {loading ? <LoadingSpinner /> : (
        <div className="row g-3">
          {departments.length === 0 ? (
            <div className="col-12 text-center py-5 text-muted">No departments found</div>
          ) : departments.map((dept) => (
            <div key={dept.id} className="col-md-6 col-lg-4">
              <div className="card stat-card h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="card-title fw-bold">{dept.departmentName}</h5>
                      <span className="badge bg-primary">{dept.departmentCode}</span>
                    </div>
                    <div className="btn-group btn-group-sm">
                      <button className="btn btn-outline-primary" onClick={() => openEditForm(dept)}>
                        <i className="bi bi-pencil" />
                      </button>
                      <button className="btn btn-outline-danger" onClick={() => setDeleteId(dept.id)}>
                        <i className="bi bi-trash" />
                      </button>
                    </div>
                  </div>
                  <hr />
                  <p className="mb-1 small"><i className="bi bi-person me-2" />{dept.managerName || 'No manager assigned'}</p>
                  <p className="mb-1 small"><i className="bi bi-geo-alt me-2" />{dept.location || 'No location'}</p>
                  <p className="mb-0 small fw-semibold text-primary">
                    <i className="bi bi-people me-2" />{dept.employeeCount} employees
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editDept ? 'Edit Department' : 'Add Department'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowForm(false)} />
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Department Name *</label>
                    <input className={`form-control ${errors.departmentName ? 'is-invalid' : ''}`} {...register('departmentName', { required: 'Required' })} />
                    {errors.departmentName && <div className="invalid-feedback">{errors.departmentName.message}</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Department Code *</label>
                    <input className={`form-control ${errors.departmentCode ? 'is-invalid' : ''}`} {...register('departmentCode', { required: 'Required' })} />
                    {errors.departmentCode && <div className="invalid-feedback">{errors.departmentCode.message}</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Manager Name</label>
                    <input className="form-control" {...register('managerName')} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Location</label>
                    <input className="form-control" {...register('location')} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={formLoading}>
                    {formLoading ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        show={!!deleteId}
        title="Delete Department"
        message="Are you sure you want to delete this department?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={formLoading}
      />
    </div>
  );
};

export default DepartmentList;
