import React, { useState } from 'react';
import {
  Users as UsersIcon,
  ShieldCheck,
  ShieldAlert,
  Lock,
  UserPlus,
  Search,
  Filter,
  Download,
  Plus,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  UserCog,
  LogOut
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  Legend
} from 'recharts';
import MetricCard from '../components/ui/MetricCard';
import './Users.css';

const usersData = [
  { id: 1, name: 'John Doe', username: 'johndoe', email: 'john.doe@company.com', role: 'System Administrator', department: 'IT', status: 'Active', lastLogin: 'May 20, 2024 10:30 AM', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
  { id: 2, name: 'Jane Smith', username: 'janesmith', email: 'jane.smith@company.com', role: 'Finance Manager', department: 'Finance', status: 'Active', lastLogin: 'May 20, 2024 09:15 AM', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { id: 3, name: 'Michael Brown', username: 'michaelbrown', email: 'michael.brown@company.com', role: 'HR Manager', department: 'HR', status: 'Active', lastLogin: 'May 20, 2024 08:45 AM', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d' },
  { id: 4, name: 'Emily Johnson', username: 'emilyjohnson', email: 'emily.johnson@company.com', role: 'Project Manager', department: 'Projects', status: 'Active', lastLogin: 'May 20, 2024 11:20 AM', avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d' },
  { id: 5, name: 'David Wilson', username: 'davidwilson', email: 'david.wilson@company.com', role: 'Inventory Manager', department: 'Supply Chain', status: 'Active', lastLogin: 'May 19, 2024 04:30 PM', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d' },
  { id: 6, name: 'Sarah Taylor', username: 'sarahtaylor', email: 'sarah.taylor@company.com', role: 'Accountant', department: 'Finance', status: 'Inactive', lastLogin: 'May 18, 2024 02:10 PM', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e' },
  { id: 7, name: 'James Anderson', username: 'jamesanderson', email: 'james.anderson@company.com', role: 'Purchase Manager', department: 'Supply Chain', status: 'Locked', lastLogin: 'May 10, 2024 11:05 AM', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024f' },
  { id: 8, name: 'Linda Martinez', username: 'lindamartinez', email: 'linda.martinez@company.com', role: 'HR Executive', department: 'HR', status: 'Active', lastLogin: 'May 20, 2024 10:00 AM', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024a' },
];

const roleData = [
  { name: 'System Administrator', value: 15, color: '#3b82f6', percent: '11.7%' },
  { name: 'Finance Manager', value: 18, color: '#10b981', percent: '14.1%' },
  { name: 'HR Manager', value: 16, color: '#8b5cf6', percent: '12.5%' },
  { name: 'Project Manager', value: 20, color: '#f59e0b', percent: '15.6%' },
  { name: 'Inventory Manager', value: 14, color: '#06b6d4', percent: '10.9%' },
  { name: 'Others', value: 45, color: '#d946ef', percent: '35.2%' },
];

const recentActivity = [
  { id: 1, user: 'John Doe', action: 'logged in', time: 'May 20, 2024 10:30 AM', icon: <UserCheck size={14} />, color: '#10b981', bg: '#ecfdf5' },
  { id: 2, user: 'Jane Smith', action: 'updated user role', time: 'May 20, 2024 09:45 AM', icon: <UserCog size={14} />, color: '#f59e0b', bg: '#fffbeb' },
  { id: 3, user: 'Michael Brown', action: 'created a new user', time: 'May 20, 2024 08:50 AM', icon: <UserPlus size={14} />, color: '#3b82f6', bg: '#eff6ff' },
  { id: 4, user: 'Emily Johnson', action: 'logged out', time: 'May 19, 2024 06:30 PM', icon: <LogOut size={14} />, color: '#ef4444', bg: '#fef2f2' },
];

const Users: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getRolePillClass = (role: string) => {
    if (role.includes('Administrator') || role.includes('Purchase')) return 'role-blue';
    if (role.includes('Finance') || role.includes('Accountant')) return 'role-green';
    if (role.includes('HR')) return 'role-purple';
    if (role.includes('Project')) return 'role-orange';
    if (role.includes('Inventory')) return 'role-cyan';
    return 'role-gray';
  };

  const getStatusPillClass = (status: string) => {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Inactive': return 'status-inactive';
      case 'Locked': return 'status-locked';
      default: return 'status-default';
    }
  };

  return (
    <div className="users-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Users</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Settings</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Users</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Download size={16} style={{ marginRight: '8px' }} /> Export
          </button>
          <button className="btn-primary">
            <Plus size={16} style={{ marginRight: '8px' }} /> Add User
          </button>
        </div>
      </div>

      <div className="metrics-grid-5">
        <MetricCard
          title="Total Users"
          value="128"
          subtext={<span style={{ color: '#64748b' }}>All users in system</span>}
          icon={<UsersIcon size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Active Users"
          value="98"
          subtext={<span style={{ color: '#64748b' }}>76.6% of total users</span>}
          icon={<ShieldCheck size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="Inactive Users"
          value="18"
          subtext={<span style={{ color: '#64748b' }}>14.1% of total users</span>}
          icon={<ShieldAlert size={24} />}
          iconBgColor="#fffbeb"
          iconColor="#f59e0b"
        />
        <MetricCard
          title="Locked Users"
          value="12"
          subtext={<span style={{ color: '#64748b' }}>9.3% of total users</span>}
          icon={<Lock size={24} />}
          iconBgColor="#fef2f2"
          iconColor="#ef4444"
        />
        <MetricCard
          title="New Users (This Month)"
          value="9"
          subtext={<span style={{ color: '#10b981', display: 'flex', alignItems: 'center' }}>↑ 12.5% from last month</span>}
          icon={<UserPlus size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
      </div>

      <div className="users-content">
        <div className="users-main">
          <div className="users-filters">
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search by name, email, or username..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-dropdowns">
              <div className="dropdown-container">
                <label>Status</label>
                <select defaultValue="All Status">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Locked</option>
                </select>
              </div>
              <div className="dropdown-container">
                <label>Role</label>
                <select defaultValue="All Roles">
                  <option>All Roles</option>
                  <option>System Administrator</option>
                  <option>Finance Manager</option>
                  <option>HR Manager</option>
                </select>
              </div>
              <div className="dropdown-container">
                <label>Department</label>
                <select defaultValue="All Departments">
                  <option>All Departments</option>
                  <option>IT</option>
                  <option>Finance</option>
                  <option>HR</option>
                  <option>Supply Chain</option>
                </select>
              </div>
            </div>

            <button className="btn-secondary filter-btn">
              <Filter size={16} style={{ marginRight: '8px' }} /> Filters
            </button>
          </div>

          <div className="table-responsive">
            <table className="users-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>#</th>
                  <th>User</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Last Login</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersData.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>
                      <div className="user-cell">
                        <img src={user.avatar} alt={user.name} className="user-avatar" />
                        <span className="user-name">{user.name}</span>
                      </div>
                    </td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-pill ${getRolePillClass(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{user.department}</td>
                    <td>
                      <span className={`status-pill ${getStatusPillClass(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>{user.lastLogin}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="icon-btn">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <div className="pagination-info">
              Showing 1 to 8 of 128 entries
            </div>
            <div className="pagination-controls">
              <button className="pagination-btn disabled"><ChevronLeft size={16} /></button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
              <button className="pagination-btn">4</button>
              <button className="pagination-btn">5</button>
              <span className="pagination-ellipsis">...</span>
              <button className="pagination-btn">16</button>
              <button className="pagination-btn"><ChevronRight size={16} /></button>

              <div className="per-page-selector">
                <select defaultValue="10">
                  <option value="10">10 / page</option>
                  <option value="20">20 / page</option>
                  <option value="50">50 / page</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="users-sidebar">
          <div className="dashboard-card">
            <h3 className="card-title">Users by Role</h3>
            <div className="role-chart-container">
              <div className="role-chart">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={roleData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {roleData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-center-label">
                  <span className="chart-center-value">Total</span>
                  <span className="chart-center-text">128</span>
                </div>
              </div>
              <div className="role-legend">
                {roleData.map((item, index) => (
                  <div className="role-legend-item" key={index}>
                    <div className="role-legend-color" style={{ backgroundColor: item.color }}></div>
                    <span className="role-legend-name">{item.name}</span>
                    <span className="role-legend-value">{item.value} ({item.percent})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3 className="card-title">Recent Activity</h3>
            <div className="activity-list">
              {recentActivity.map((activity) => (
                <div className="activity-item" key={activity.id}>
                  <div className="activity-icon" style={{ backgroundColor: activity.bg, color: activity.color }}>
                    {activity.icon}
                  </div>
                  <div className="activity-details">
                    <p className="activity-text">
                      <span className="activity-user">{activity.user}</span> {activity.action}
                    </p>
                    <p className="activity-time">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="view-all-btn">
              View all activity &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
