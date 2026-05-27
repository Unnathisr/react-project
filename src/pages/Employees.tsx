import React from 'react';
import { 
  Download, 
  Upload, 
  Plus, 
  Users, 
  Briefcase, 
  UserCheck, 
  UserPlus, 
  Building, 
  Search, 
  Filter,
  MoreVertical,
  ArrowUp
} from 'lucide-react';
import MetricCard from '../components/ui/MetricCard';
import Table from '../components/ui/Table';
import Badge from '../components/ui/Badge';
import './Employees.css';

const employeesData = [
  {
    id: 'EMP-1001',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    department: 'Engineering',
    designation: 'Software Developer',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    type: 'Full Time',
    status: 'Active',
    joinDate: 'Jan 15, 2023',
  },
  {
    id: 'EMP-1002',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    department: 'Marketing',
    designation: 'Marketing Manager',
    email: 'jane.smith@company.com',
    phone: '+1 (555) 234-5678',
    type: 'Full Time',
    status: 'Active',
    joinDate: 'Feb 10, 2023',
  },
  {
    id: 'EMP-1003',
    name: 'Michael Brown',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    department: 'Finance',
    designation: 'Accountant',
    email: 'michael.brown@company.com',
    phone: '+1 (555) 345-6789',
    type: 'Full Time',
    status: 'Active',
    joinDate: 'Mar 05, 2023',
  },
  {
    id: 'EMP-1004',
    name: 'Emily Johnson',
    avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    department: 'HR',
    designation: 'HR Executive',
    email: 'emily.johnson@company.com',
    phone: '+1 (555) 456-7890',
    type: 'Full Time',
    status: 'Active',
    joinDate: 'Apr 12, 2023',
  },
  {
    id: 'EMP-1005',
    name: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    department: 'Engineering',
    designation: 'DevOps Engineer',
    email: 'david.wilson@company.com',
    phone: '+1 (555) 567-8901',
    type: 'Full Time',
    status: 'On Leave',
    joinDate: 'May 20, 2023',
  },
  {
    id: 'EMP-1006',
    name: 'Sarah Taylor',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e',
    department: 'Sales',
    designation: 'Sales Executive',
    email: 'sarah.taylor@company.com',
    phone: '+1 (555) 678-9012',
    type: 'Part Time',
    status: 'Active',
    joinDate: 'Jun 01, 2023',
  },
];

const Employees: React.FC = () => {
  const columns = [
    {
      key: 'rowIndex',
      label: '#',
      render: (row: any) => employeesData.findIndex(e => e.id === row.id) + 1
    },
    { key: 'id', label: 'Employee ID' },
    { 
      key: 'name', 
      label: 'Name',
      render: (row: any) => (
        <div className="employee-name-cell">
          <img src={row.avatar} alt={row.name} className="employee-avatar" />
          <span className="employee-name">{row.name}</span>
        </div>
      )
    },
    { key: 'department', label: 'Department' },
    { key: 'designation', label: 'Designation' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { 
      key: 'type', 
      label: 'Employment Type',
      render: (row: any) => {
        let variant: 'success' | 'warning' | 'danger' | 'info' | 'default' = 'default';
        if (row.type === 'Full Time') variant = 'success';
        if (row.type === 'Part Time') variant = 'info';
        return <Badge variant={variant}>{row.type}</Badge>;
      }
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => {
        let variant: 'success' | 'warning' | 'danger' | 'info' | 'default' = 'default';
        if (row.status === 'Active') variant = 'success';
        if (row.status === 'On Leave') variant = 'warning';
        return <Badge variant={variant}>{row.status}</Badge>;
      }
    },
    { key: 'joinDate', label: 'Join Date' },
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
    <div className="employees-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Employees</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>HR</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Employees</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            Export <MoreVertical size={14} style={{ marginLeft: '-4px', marginRight: '-4px' }} /> {/* Note: The design has a chevron, but we can just use a similar icon or export chevron. I'll use export and chevron down but let's stick to simple text if icon is not imported. Actually, the design has "Export v". */}
          </button>
          <button className="btn-secondary">
            <Upload size={16} /> Import
          </button>
          <button className="btn-primary">
            <Plus size={16} /> Add Employee
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="Total Employees"
          value="648"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 6.4% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<Users size={24} />}
          iconBgColor="#fff7ed"
          iconColor="#f97316"
        />
        <MetricCard
          title="Active Employees"
          value="612"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 5.7% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<Briefcase size={24} />} /* Reusing briefcase for green icon as it resembles a bag/badge */
          iconBgColor="#f0fdf4"
          iconColor="#22c55e"
        />
        <MetricCard
          title="On Leave"
          value="18"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 2.3% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<UserCheck size={24} />}
          iconBgColor="#faf5ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="New Hires (This Month)"
          value="12"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 20% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<UserPlus size={24} />}
          iconBgColor="#fffbeb"
          iconColor="#f59e0b"
        />
        <MetricCard
          title="Departments"
          value="24"
          subtext={<span className="trend-neutral">No change</span>}
          icon={<Building size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
      </div>

      <div className="filters-section">
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search by name, email, or employee ID..." />
        </div>
        
        <div className="filter-group">
          <label className="filter-label">Department</label>
          <select className="filter-select">
            <option>All Departments</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Finance</option>
            <option>HR</option>
            <option>Sales</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Designation</label>
          <select className="filter-select">
            <option>All Designations</option>
            <option>Software Developer</option>
            <option>Marketing Manager</option>
            <option>Accountant</option>
            <option>HR Executive</option>
            <option>DevOps Engineer</option>
            <option>Sales Executive</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Employment Type</label>
          <select className="filter-select">
            <option>All Types</option>
            <option>Full Time</option>
            <option>Part Time</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Status</label>
          <select className="filter-select">
            <option>All</option>
            <option>Active</option>
            <option>On Leave</option>
          </select>
        </div>

        <button className="btn-filter">
          <Filter size={16} /> Filters
        </button>
      </div>

      <div className="table-section">
        <Table 
          columns={columns} 
          data={employeesData} 
          totalEntries={648} 
        />
      </div>
    </div>
  );
};

export default Employees;
