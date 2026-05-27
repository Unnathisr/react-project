import React, { useState } from 'react';
import { 
  Users, 
  Shield, 
  ShieldCheck, 
  UserCog, 
  Lock, 
  Download, 
  Edit2, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip,
} from 'recharts';
import MetricCard from '../components/ui/MetricCard';
import './Roles.css';

const rolesData = [
  { id: 1, name: 'System Administrator', type: 'System', users: 15, description: 'Full access to all modules and settings', status: 'Active' },
  { id: 2, name: 'Finance Manager', type: 'Custom', users: 18, description: 'Manage finance, accounting and reports', status: 'Active' },
  { id: 3, name: 'HR Manager', type: 'Custom', users: 16, description: 'Manage HR, payroll, attendance and leave', status: 'Active' },
  { id: 4, name: 'Project Manager', type: 'Custom', users: 20, description: 'Manage projects, tasks and resources', status: 'Active' },
  { id: 5, name: 'Inventory Manager', type: 'Custom', users: 14, description: 'Manage inventory, stock and warehouses', status: 'Active' },
  { id: 6, name: 'Purchase Manager', type: 'Custom', users: 12, description: 'Manage purchase orders and vendors', status: 'Active' },
  { id: 7, name: 'Sales Manager', type: 'Custom', users: 10, description: 'Manage sales, customers and quotations', status: 'Active' },
  { id: 8, name: 'Accountant', type: 'Custom', users: 8, description: 'Manage accounting entries and reconciliation', status: 'Active' },
];

const roleTypeData = [
  { name: 'Custom Roles', value: 15, color: '#3b82f6', percent: '83.3%' },
  { name: 'System Roles', value: 3, color: '#10b981', percent: '16.7%' },
];

const permissionsData = [
  { module: 'Finance', count: 24, max: 25, color: '#3b82f6' },
  { module: 'HR', count: 22, max: 25, color: '#3b82f6' },
  { module: 'Supply Chain', count: 20, max: 25, color: '#8b5cf6' },
  { module: 'Projects', count: 18, max: 25, color: '#8b5cf6' },
  { module: 'Reports', count: 16, max: 25, color: '#64748b' },
  { module: 'Settings', count: 12, max: 25, color: '#06b6d4' },
];

const topRoles = [
  { id: 1, abbr: 'PM', name: 'Project Manager', users: 20, color: '#a855f7', bg: '#f3e8ff' },
  { id: 2, abbr: 'FM', name: 'Finance Manager', users: 18, color: '#a855f7', bg: '#f3e8ff' },
  { id: 3, abbr: 'HM', name: 'HR Manager', users: 16, color: '#10b981', bg: '#ecfdf5' },
  { id: 4, abbr: 'IM', name: 'Inventory Manager', users: 14, color: '#10b981', bg: '#ecfdf5' },
  { id: 5, abbr: 'PM', name: 'Purchase Manager', users: 12, color: '#f59e0b', bg: '#fffbeb' },
];

const Roles: React.FC = () => {
  return (
    <div className="roles-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Roles</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Settings</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Roles</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Download size={16} style={{ marginRight: '8px' }} /> Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
        </div>
      </div>

      <div className="metrics-grid-5">
        <MetricCard
          title="Total Roles"
          value="18"
          subtext={<span style={{ color: '#64748b' }}>All roles in system</span>}
          icon={<Users size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Custom Roles"
          value="15"
          subtext={<span style={{ color: '#64748b' }}>83.3% of total roles</span>}
          icon={<ShieldCheck size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="System Roles"
          value="3"
          subtext={<span style={{ color: '#64748b' }}>16.7% of total roles</span>}
          icon={<UserCog size={24} />}
          iconBgColor="#fffbeb"
          iconColor="#f59e0b"
        />
        <MetricCard
          title="Users Assigned"
          value="128"
          subtext={<span style={{ color: '#64748b' }}>Users with roles</span>}
          icon={<Users size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="Permissions"
          value="156"
          subtext={<span style={{ color: '#64748b' }}>Total permissions</span>}
          icon={<Lock size={24} />}
          iconBgColor="#fff7ed"
          iconColor="#f97316"
        />
      </div>

      <div className="roles-content">
        <div className="roles-main">
          <div className="table-responsive">
            <table className="roles-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>#</th>
                  <th>Role Name</th>
                  <th>Role Type</th>
                  <th style={{ textAlign: 'center' }}>Users</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rolesData.map((role) => (
                  <tr key={role.id}>
                    <td>{role.id}</td>
                    <td className="font-medium text-slate-800">{role.name}</td>
                    <td>
                      <span className={`role-type-pill ${role.type === 'System' ? 'type-system' : 'type-custom'}`}>
                        {role.type}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>{role.users}</td>
                    <td className="text-slate-500">{role.description}</td>
                    <td>
                      <span className="status-pill status-active">
                        {role.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div className="action-buttons">
                        <button className="icon-btn">
                          <Edit2 size={16} />
                        </button>
                        <button className="icon-btn">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <div className="pagination-info">
              Showing 1 to 8 of 18 entries
            </div>
            <div className="pagination-controls">
              <button className="pagination-btn disabled"><ChevronLeft size={16} /></button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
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

        <div className="roles-sidebar">
          <div className="dashboard-card">
            <h3 className="card-title">Roles by Type</h3>
            <div className="role-chart-container">
              <div className="role-chart">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={roleTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {roleTypeData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-center-label">
                  <span className="chart-center-value">Total</span>
                  <span className="chart-center-text">18</span>
                </div>
              </div>
              <div className="role-legend">
                {roleTypeData.map((item, index) => (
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
            <h3 className="card-title">Permissions by Module</h3>
            <div className="permissions-list">
              {permissionsData.map((item, idx) => (
                <div className="permission-item" key={idx}>
                  <div className="permission-header">
                    <span className="permission-module">{item.module}</span>
                    <span className="permission-count">{item.count}</span>
                  </div>
                  <div className="permission-track">
                    <div 
                      className="permission-fill" 
                      style={{ 
                        width: `${(item.count / item.max) * 100}%`,
                        backgroundColor: item.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
              <div className="permission-axis">
                <span>0</span>
                <span>5</span>
                <span>10</span>
                <span>15</span>
                <span>20</span>
                <span>25</span>
              </div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3 className="card-title">Top Roles by Users</h3>
            <div className="top-roles-list">
              {topRoles.map((role) => (
                <div className="top-role-item" key={role.id}>
                  <div className="top-role-icon" style={{ backgroundColor: role.bg, color: role.color }}>
                    {role.abbr}
                  </div>
                  <div className="top-role-name">{role.name}</div>
                  <div className="top-role-users">{role.users} Users</div>
                </div>
              ))}
            </div>
            <button className="view-all-btn" style={{ marginTop: '16px' }}>
              View all roles &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roles;
