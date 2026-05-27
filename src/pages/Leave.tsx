import React from 'react';
import { 
  Calendar, 
  Palmtree, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search,
  Filter,
  MoreVertical,
  Plus,
  CalendarDays
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import MetricCard from '../components/ui/MetricCard';
import Table from '../components/ui/Table';
import Badge from '../components/ui/Badge';
import './Leave.css';
import './Employees.css'; // Reusing some base layout classes from Employees.css

const leaveData = [
  {
    id: 'LV-2024-001',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    department: 'Engineering',
    leaveType: 'Annual Leave',
    fromDate: 'May 20, 2024',
    toDate: 'May 24, 2024',
    days: 5,
    reason: 'Family vacation',
    status: 'Approved',
    appliedOn: 'May 10, 2024',
  },
  {
    id: 'LV-2024-002',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    department: 'Marketing',
    leaveType: 'Sick Leave',
    fromDate: 'May 15, 2024',
    toDate: 'May 16, 2024',
    days: 2,
    reason: 'Fever and cold',
    status: 'Pending',
    appliedOn: 'May 11, 2024',
  },
  {
    id: 'LV-2024-003',
    name: 'Michael Brown',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    department: 'Finance',
    leaveType: 'Annual Leave',
    fromDate: 'May 28, 2024',
    toDate: 'May 31, 2024',
    days: 4,
    reason: 'Trip plan',
    status: 'Approved',
    appliedOn: 'May 12, 2024',
  },
  {
    id: 'LV-2024-004',
    name: 'Emily Johnson',
    avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    department: 'HR',
    leaveType: 'Personal Leave',
    fromDate: 'May 18, 2024',
    toDate: 'May 18, 2024',
    days: 1,
    reason: 'Personal work',
    status: 'Rejected',
    appliedOn: 'May 13, 2024',
  },
  {
    id: 'LV-2024-005',
    name: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    department: 'Engineering',
    leaveType: 'Sick Leave',
    fromDate: 'May 10, 2024',
    toDate: 'May 12, 2024',
    days: 3,
    reason: 'Medical checkup',
    status: 'Approved',
    appliedOn: 'May 09, 2024',
  },
  {
    id: 'LV-2024-006',
    name: 'Sarah Taylor',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e',
    department: 'Sales',
    leaveType: 'Annual Leave',
    fromDate: 'May 25, 2024',
    toDate: 'May 29, 2024',
    days: 5,
    reason: 'Vacation',
    status: 'Pending',
    appliedOn: 'May 14, 2024',
  },
];

const donutData = [
  { name: 'Annual Leave', value: 45, color: '#2563eb' },
  { name: 'Sick Leave', value: 28, color: '#10b981' },
  { name: 'Personal Leave', value: 20, color: '#8b5cf6' },
  { name: 'Comp Off', value: 19, color: '#f59e0b' },
  { name: 'Other', value: 8, color: '#c4b5fd' }, // Using a lighter purple for other
];

const Leave: React.FC = () => {
  const columns = [
    {
      key: 'rowIndex',
      label: '#',
      render: (row: any) => leaveData.findIndex(e => e.id === row.id) + 1
    },
    { key: 'id', label: 'Leave ID' },
    { 
      key: 'name', 
      label: 'Employee',
      render: (row: any) => (
        <div className="employee-name-cell">
          <img src={row.avatar} alt={row.name} className="employee-avatar" />
          <span className="employee-name">{row.name}</span>
        </div>
      )
    },
    { key: 'department', label: 'Department' },
    { key: 'leaveType', label: 'Leave Type' },
    { key: 'fromDate', label: 'From Date' },
    { key: 'toDate', label: 'To Date' },
    { key: 'days', label: 'Days' },
    { key: 'reason', label: 'Reason' },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => {
        let variant: 'success' | 'warning' | 'danger' | 'info' | 'default' = 'default';
        if (row.status === 'Approved') variant = 'success';
        if (row.status === 'Pending') variant = 'warning';
        if (row.status === 'Rejected') variant = 'danger';
        return <Badge variant={variant}>{row.status}</Badge>;
      }
    },
    { key: 'appliedOn', label: 'Applied On' },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <button className="action-btn">
          <MoreVertical size={16} />
        </button>
      )
    }
  ];

  return (
    <div className="leave-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Leave</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>HR</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Leave</span>
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="Total Leave Balance"
          value="245.5"
          subtext={<span style={{ color: '#64748b' }}>Days</span>}
          icon={<Calendar size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Leave Taken (This Year)"
          value="78.5"
          subtext={<span style={{ color: '#64748b' }}>Days</span>}
          icon={<Palmtree size={24} />}
          iconBgColor="#f0fdf4"
          iconColor="#22c55e"
        />
        <MetricCard
          title="Pending Requests"
          value="12"
          subtext={<span style={{ color: '#64748b' }}>Requests</span>}
          icon={<Clock size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
        <MetricCard
          title="Approved (This Year)"
          value="66"
          subtext={<span style={{ color: '#64748b' }}>Requests</span>}
          icon={<CheckCircle size={24} />}
          iconBgColor="#dcfce7"
          iconColor="#16a34a"
        />
        <MetricCard
          title="Cancelled (This Year)"
          value="6"
          subtext={<span style={{ color: '#64748b' }}>Requests</span>}
          icon={<XCircle size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
      </div>

      <div className="leave-content">
        <div className="leave-main">
          <div className="filters-section">
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search by employee name or ID..." />
            </div>
            
            <div className="filter-group">
              <label className="filter-label">Department</label>
              <select className="filter-select">
                <option>All Departments</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Leave Type</label>
              <select className="filter-select">
                <option>All Types</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Leave Status</label>
              <select className="filter-select">
                <option>All Status</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Date Range</label>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <select className="filter-select" style={{ paddingRight: '40px', minWidth: '200px' }}>
                  <option>May 1, 2024 - May 31, 2024</option>
                </select>
                <button className="calendar-icon-btn">
                  <CalendarDays size={16} />
                </button>
              </div>
            </div>

            <button className="btn-filter">
              <Filter size={16} /> Filters
            </button>
          </div>

          <div className="table-section">
            <Table 
              columns={columns} 
              data={leaveData} 
              totalEntries={12} 
            />
          </div>
        </div>

        <div className="leave-sidebar">
          <div className="chart-card">
            <h3 className="chart-title">Leave Balance Overview</h3>
            <div className="progress-list">
              <div className="progress-item">
                <div className="progress-header">
                  <span className="progress-label">Annual Leave</span>
                  <span className="progress-value"><span>12.5</span> / 20 days</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: '62.5%', backgroundColor: '#2563eb' }}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-header">
                  <span className="progress-label">Sick Leave</span>
                  <span className="progress-value"><span>8</span> / 10 days</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: '80%', backgroundColor: '#10b981' }}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-header">
                  <span className="progress-label">Personal Leave</span>
                  <span className="progress-value"><span>4</span> / 5 days</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: '80%', backgroundColor: '#8b5cf6' }}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-header">
                  <span className="progress-label">Comp Off</span>
                  <span className="progress-value"><span>3</span> / 5 days</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: '60%', backgroundColor: '#f59e0b' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Leave Types</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ width: '120px', height: '120px', position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => `${value}`} />
                  </PieChart>
                </ResponsiveContainer>
                <div 
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Total</div>
                  <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#1e293b' }}>
                    120
                  </div>
                </div>
              </div>
              
              <div className="donut-legend" style={{ marginTop: 0, flex: 1 }}>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#2563eb' }}></div>
                    Annual Leave
                  </div>
                  <div className="legend-value">45 (38%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
                    Sick Leave
                  </div>
                  <div className="legend-value">28 (24%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#8b5cf6' }}></div>
                    Personal Leave
                  </div>
                  <div className="legend-value">20 (17%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></div>
                    Comp Off
                  </div>
                  <div className="legend-value">19 (16%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#c4b5fd' }}></div>
                    Other
                  </div>
                  <div className="legend-value">8 (5%)</div>
                </div>
              </div>
            </div>
            
            <button className="btn-primary-block">
              <Plus size={16} /> Apply Leave
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leave;
