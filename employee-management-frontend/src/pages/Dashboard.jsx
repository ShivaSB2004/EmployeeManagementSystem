import { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { dashboardService } from '../services/employeeService';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

const StatCard = ({ title, value, icon, color }) => (
  <div className="card stat-card">
    <div className="card-body d-flex align-items-center gap-3">
      <div className="stat-icon" style={{ backgroundColor: `${color}20`, color }}>
        <i className={`bi ${icon}`} />
      </div>
      <div>
        <p className="text-muted mb-0 small">{title}</p>
        <h3 className="mb-0 fw-bold">{value}</h3>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await dashboardService.getStats();
        setStats(response.data.data);
      } catch {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  const deptChartData = {
    labels: stats?.employeesPerDepartment?.map((d) => d.name) || [],
    datasets: [{
      label: 'Employees',
      data: stats?.employeesPerDepartment?.map((d) => d.count) || [],
      backgroundColor: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
    }],
  };

  const hiringChartData = {
    labels: stats?.monthlyHiring?.map((d) => d.month) || [],
    datasets: [{
      label: 'Hires',
      data: stats?.monthlyHiring?.map((d) => d.count) || [],
      backgroundColor: '#4f46e5',
      borderRadius: 6,
    }],
  };

  const genderChartData = {
    labels: stats?.genderDistribution?.map((d) => d.gender) || [],
    datasets: [{
      data: stats?.genderDistribution?.map((d) => d.count) || [],
      backgroundColor: ['#4f46e5', '#ec4899', '#6b7280'],
    }],
  };

  const salaryChartData = {
    labels: stats?.salaryDistribution?.map((d) => d.range) || [],
    datasets: [{
      label: 'Employees',
      data: stats?.salaryDistribution?.map((d) => d.count) || [],
      backgroundColor: ['#10b981', '#06b6d4', '#f59e0b', '#ef4444'],
      borderRadius: 6,
    }],
  };

  return (
    <div>
      <h4 className="mb-4 fw-bold">Dashboard</h4>
      <div className="row g-3 mb-4">
        <div className="col-md-4 col-lg-2">
          <StatCard title="Total Employees" value={stats?.totalEmployees || 0} icon="bi-people-fill" color="#4f46e5" />
        </div>
        <div className="col-md-4 col-lg-2">
          <StatCard title="Active" value={stats?.activeEmployees || 0} icon="bi-check-circle-fill" color="#10b981" />
        </div>
        <div className="col-md-4 col-lg-2">
          <StatCard title="Inactive" value={stats?.inactiveEmployees || 0} icon="bi-x-circle-fill" color="#ef4444" />
        </div>
        <div className="col-md-4 col-lg-2">
          <StatCard title="Departments" value={stats?.totalDepartments || 0} icon="bi-building" color="#06b6d4" />
        </div>
        <div className="col-md-4 col-lg-2">
          <StatCard title="Today's Joiners" value={stats?.todayNewJoiners || 0} icon="bi-person-plus-fill" color="#f59e0b" />
        </div>
        <div className="col-md-4 col-lg-2">
          <StatCard title="Monthly Hiring" value={stats?.monthlyHiringCount || 0} icon="bi-graph-up" color="#8b5cf6" />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title fw-bold">Employees per Department</h6>
              <div className="chart-container">
                <Bar data={deptChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title fw-bold">Monthly Hiring</h6>
              <div className="chart-container">
                <Bar data={hiringChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title fw-bold">Gender Distribution</h6>
              <div className="chart-container d-flex justify-content-center">
                <Doughnut data={genderChartData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title fw-bold">Salary Distribution</h6>
              <div className="chart-container">
                <Bar data={salaryChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
