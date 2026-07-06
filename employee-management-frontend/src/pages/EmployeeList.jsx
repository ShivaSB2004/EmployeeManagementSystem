import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { employeeService } from '../services/employeeService';
import { formatDate, formatCurrency, getProfileImageUrl, downloadBlob } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDialog from '../components/ConfirmDialog';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const pageSize = 10;

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const params = { page, size: pageSize, sortBy, sortDir };
      if (keyword) params.keyword = keyword;
      if (statusFilter) params.status = statusFilter;
      const response = await employeeService.getPaginated(params);
      const data = response.data.data;
      setEmployees(data.content);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);
    } catch {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEmployees(); }, [page, sortBy, sortDir, statusFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    fetchEmployees();
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await employeeService.delete(deleteId);
      toast.success('Employee deleted successfully');
      setDeleteId(null);
      fetchEmployees();
    } catch {
      // handled by interceptor
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await employeeService.exportExcel();
      downloadBlob(response.data, 'employees.xlsx');
      toast.success('Export downloaded successfully');
    } catch {
      toast.error('Failed to export employees');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await employeeService.toggleStatus(id);
      toast.success('Status updated');
      fetchEmployees();
    } catch {
      // handled
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Employees</h4>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-success btn-sm" onClick={handleExport}>
            <i className="bi bi-file-earmark-excel me-1" />Export
          </button>
          <Link to="/employees/add" className="btn btn-primary btn-sm">
            <i className="bi bi-person-plus me-1" />Add Employee
          </Link>
        </div>
      </div>

      <div className="card mb-3">
        <div className="card-body">
          <form onSubmit={handleSearch} className="row g-2 align-items-end">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Search by name, code, email, department..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <select className="form-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}>
                <option value="">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
            <div className="col-md-2">
              <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="id">Sort by ID</option>
                <option value="firstName">Sort by Name</option>
                <option value="salary">Sort by Salary</option>
                <option value="joiningDate">Sort by Join Date</option>
              </select>
            </div>
            <div className="col-md-2">
              <select className="form-select" value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">
                <i className="bi bi-search me-1" />Search
              </button>
            </div>
          </form>
        </div>
      </div>

      {loading ? <LoadingSpinner /> : (
        <>
          <div className="card">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Employee</th>
                    <th>Code</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.length === 0 ? (
                    <tr><td colSpan="8" className="text-center py-4 text-muted">No employees found</td></tr>
                  ) : employees.map((emp) => (
                    <tr key={emp.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          {emp.profileImage ? (
                            <img src={getProfileImageUrl(emp.profileImage)} alt="" className="profile-image-sm" />
                          ) : (
                            <div className="profile-image-sm bg-primary text-white d-flex align-items-center justify-content-center">
                              {emp.firstName?.[0]}{emp.lastName?.[0]}
                            </div>
                          )}
                          <span>{emp.firstName} {emp.lastName}</span>
                        </div>
                      </td>
                      <td>{emp.employeeCode}</td>
                      <td>{emp.email}</td>
                      <td>{emp.departmentName || '-'}</td>
                      <td>{emp.designation}</td>
                      <td>{formatCurrency(emp.salary)}</td>
                      <td>
                        <span className={`badge ${emp.status === 'ACTIVE' ? 'badge-active' : 'badge-inactive'}`}>
                          {emp.status}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <Link to={`/employees/${emp.id}`} className="btn btn-outline-info" title="View">
                            <i className="bi bi-eye" />
                          </Link>
                          <Link to={`/employees/edit/${emp.id}`} className="btn btn-outline-primary" title="Edit">
                            <i className="bi bi-pencil" />
                          </Link>
                          <button className="btn btn-outline-warning" onClick={() => handleToggleStatus(emp.id)} title="Toggle Status">
                            <i className="bi bi-toggle-on" />
                          </button>
                          <button className="btn btn-outline-danger" onClick={() => setDeleteId(emp.id)} title="Delete">
                            <i className="bi bi-trash" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="text-muted small">Showing {employees.length} of {totalElements} employees</span>
            <nav>
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${page === 0 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(page - 1)}>Previous</button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                  <li key={i} className={`page-item ${page === i ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setPage(i)}>{i + 1}</button>
                  </li>
                ))}
                <li className={`page-item ${page >= totalPages - 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
                </li>
              </ul>
            </nav>
          </div>
        </>
      )}

      <ConfirmDialog
        show={!!deleteId}
        title="Delete Employee"
        message="Are you sure you want to delete this employee? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleteLoading}
      />
    </div>
  );
};

export default EmployeeList;
