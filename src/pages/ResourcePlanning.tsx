import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  UserCheck, 
  UserMinus, 
  CalendarClock,
  Timer,
  ChevronDown,
  Filter
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import MetricCard from '../components/ui/MetricCard';
import './ResourcePlanning.css';
import './Employees.css'; // Reusing base layout classes

const utilizationData = [
  { name: 'May 1', value: 72 },
  { name: 'May 8', value: 75 },
  { name: 'May 15', value: 78 },
  { name: 'May 22', value: 80 },
  { name: 'May 29', value: 78 },
];

const resourceData = [
  {
    id: '1',
    name: 'John Doe',
    role: 'Project Manager',
    department: 'IT',
    utilization: 85,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    weeks: [
      { project: 'ERP Implementation', hours: 40, color: 'blue' },
      { project: 'Mobile App Dev', hours: 40, color: 'blue' },
      { project: 'Mobile App Dev', hours: 40, color: 'blue' },
      { project: 'Cloud Migration', hours: 40, color: 'blue' },
      { project: 'Cloud Migration', hours: 30, color: 'blue' },
    ]
  },
  {
    id: '2',
    name: 'Jane Smith',
    role: 'UI/UX Designer',
    department: 'Design',
    utilization: 70,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    weeks: [
      { project: 'Website Redesign', hours: 35, color: 'green' },
      { project: 'Website Redesign', hours: 35, color: 'green' },
      { project: 'Mobile App Dev', hours: 20, color: 'blue' },
      { project: 'Mobile App Dev', hours: 35, color: 'green' },
      null
    ]
  },
  {
    id: '3',
    name: 'Michael Brown',
    role: 'Developer',
    department: 'IT',
    utilization: 100,
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    weeks: [
      { project: 'ERP Implementation', hours: 40, color: 'blue' },
      { project: 'ERP Implementation', hours: 40, color: 'blue' },
      { project: 'ERP Implementation', hours: 40, color: 'blue' },
      { project: 'ERP Implementation', hours: 40, color: 'blue' },
      { project: 'ERP Implementation', hours: 40, color: 'blue' }
    ]
  },
  {
    id: '4',
    name: 'Emily Johnson',
    role: 'Business Analyst',
    department: 'IT',
    utilization: 60,
    avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    weeks: [
      { project: 'ERP Implementation', hours: 30, color: 'blue' },
      { project: 'ERP Implementation', hours: 30, color: 'blue' },
      { project: 'Data Warehouse Setup', hours: 20, color: 'green' },
      { project: 'Data Warehouse Setup', hours: 20, color: 'green' },
      null
    ]
  },
  {
    id: '5',
    name: 'David Wilson',
    role: 'DevOps Engineer',
    department: 'IT',
    utilization: 90,
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    weeks: [
      { project: 'Cloud Migration', hours: 40, color: 'blue' },
      { project: 'Cloud Migration', hours: 40, color: 'blue' },
      { project: 'Cloud Migration', hours: 40, color: 'blue' },
      { project: 'Cloud Migration', hours: 40, color: 'blue' },
      { project: 'Cloud Migration', hours: 30, color: 'blue' }
    ]
  },
  {
    id: '6',
    name: 'Sarah Taylor',
    role: 'QA Engineer',
    department: 'Quality',
    utilization: 50,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e',
    weeks: [
      { project: 'Mobile App Dev', hours: 20, color: 'green' },
      { project: 'Mobile App Dev', hours: 20, color: 'green' },
      null,
      { project: 'HRMS Integration', hours: 20, color: 'blue' },
      { project: 'HRMS Integration', hours: 20, color: 'blue' }
    ]
  },
  {
    id: '7',
    name: 'Robert Garcia',
    role: 'Solution Architect',
    department: 'IT',
    utilization: 30,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024f',
    weeks: [
      null,
      null,
      { project: 'ERP Implementation', hours: 20, color: 'blue' },
      { project: 'Cloud Migration', hours: 10, color: 'blue' },
      null
    ]
  },
  {
    id: '8',
    name: 'Linda Martinez',
    role: 'Data Engineer',
    department: 'IT',
    utilization: 80,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024a',
    weeks: [
      { project: 'Data Warehouse Setup', hours: 40, color: 'blue' },
      { project: 'Data Warehouse Setup', hours: 40, color: 'blue' },
      { project: 'Data Warehouse Setup', hours: 20, color: 'blue' },
      null,
      null
    ]
  }
];

const ResourcePlanning: React.FC = () => {
  const [activeTab, setActiveTab] = useState('allocation');

  return (
    <div className="resource-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Resource Planning</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Projects</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Resource Planning</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            May 2024 <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-secondary">
            <Filter size={14} style={{ marginRight: '4px' }} /> Filters <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            + Allocate Resource
          </button>
        </div>
      </div>

      <div className="metrics-grid-6">
        <MetricCard
          title="Total Resources"
          value="86"
          subtext={<span style={{ color: '#64748b' }}>All active resources</span>}
          icon={<Users size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Billable Utilization"
          value="78%"
          subtext={<span style={{ color: '#64748b' }}>This month average</span>}
          icon={<ShieldCheck size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="Available Resources"
          value="18"
          subtext={<span style={{ color: '#64748b' }}>Available this month</span>}
          icon={<UserCheck size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="Overallocated"
          value="8"
          subtext={<span style={{ color: '#64748b' }}>Resources</span>}
          icon={<UserMinus size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
        <MetricCard
          title="Planned Hours"
          value="12,540h"
          subtext={<span style={{ color: '#64748b' }}>This month</span>}
          icon={<CalendarClock size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="Capacity Hours"
          value="16,080h"
          subtext={<span style={{ color: '#64748b' }}>This month</span>}
          icon={<Timer size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
      </div>

      <div className="resource-content">
        <div className="resource-main">
          <div className="resource-tabs">
            <button 
              className={`resource-tab ${activeTab === 'allocation' ? 'active' : ''}`}
              onClick={() => setActiveTab('allocation')}
            >
              Resource Allocation
            </button>
            <button 
              className={`resource-tab ${activeTab === 'utilization' ? 'active' : ''}`}
              onClick={() => setActiveTab('utilization')}
            >
              Utilization Overview
            </button>
            <button 
              className={`resource-tab ${activeTab === 'availability' ? 'active' : ''}`}
              onClick={() => setActiveTab('availability')}
            >
              Availability Calendar
            </button>
          </div>

          <div className="table-responsive">
            <table className="resource-table">
              <thead>
              <tr>
                <th>Resource</th>
                <th>Role</th>
                <th>Department</th>
                <th style={{ textAlign: 'center' }}>Utilization</th>
                <th>
                  <div style={{ textAlign: 'center', fontSize: '11px', fontWeight: 'normal', color: '#94a3b8', marginBottom: '2px' }}>May 2024</div>
                  <div style={{ textAlign: 'center' }}>Week 1 (May 1 - 5)</div>
                </th>
                <th>
                  <div style={{ textAlign: 'center', fontSize: '11px', fontWeight: 'normal', color: '#94a3b8', marginBottom: '2px' }}>&nbsp;</div>
                  <div style={{ textAlign: 'center' }}>Week 2 (May 6 - 12)</div>
                </th>
                <th>
                  <div style={{ textAlign: 'center', fontSize: '11px', fontWeight: 'normal', color: '#94a3b8', marginBottom: '2px' }}>&nbsp;</div>
                  <div style={{ textAlign: 'center' }}>Week 3 (May 13 - 19)</div>
                </th>
                <th>
                  <div style={{ textAlign: 'center', fontSize: '11px', fontWeight: 'normal', color: '#94a3b8', marginBottom: '2px' }}>&nbsp;</div>
                  <div style={{ textAlign: 'center' }}>Week 4 (May 20 - 26)</div>
                </th>
                <th>
                  <div style={{ textAlign: 'center', fontSize: '11px', fontWeight: 'normal', color: '#94a3b8', marginBottom: '2px' }}>&nbsp;</div>
                  <div style={{ textAlign: 'center' }}>Week 5 (May 27 - 31)</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {resourceData.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div className="resource-cell">
                      <img src={row.avatar} alt={row.name} className="resource-avatar" />
                      <span className="resource-name">{row.name}</span>
                    </div>
                  </td>
                  <td>{row.role}</td>
                  <td>{row.department}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={
                      row.utilization >= 100 ? 'util-high' : 
                      row.utilization < 50 ? 'util-low' : 'util-med'
                    }>
                      {row.utilization}%
                    </span>
                  </td>
                  {row.weeks.map((week, idx) => (
                    <td key={idx}>
                      {week ? (
                        <div className={`allocation-pill ${week.color === 'blue' ? 'pill-blue' : 'pill-green'}`}>
                          <span>{week.project}</span>
                          <span>{week.hours}h</span>
                        </div>
                      ) : (
                        <span className="pill-empty">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          </div>

          <div className="table-legend">
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#ef4444' }}></div>
              Fully Allocated (100%)
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#f97316' }}></div>
              High Utilization (80-99%)
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#f59e0b' }}></div>
              Medium Utilization (50-79%)
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#10b981' }}></div>
              Low Utilization (0-49%)
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#94a3b8' }}></div>
              Available
            </div>
          </div>
        </div>

        <div className="resource-sidebar">
          <div className="forecast-card" style={{ padding: '20px' }}>
            <h3 className="forecast-card-title" style={{ marginBottom: '16px' }}>Utilization Overview</h3>
            <div style={{ height: '180px', marginLeft: '-20px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={utilizationData} margin={{ top: 20, right: 20, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b' }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    tickFormatter={(value) => `${value}%`}
                    domain={[0, 100]}
                    ticks={[0, 25, 50, 75, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    labelStyle={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}
                    formatter={(value: any) => [`${value}%`, 'Utilization']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#2563eb" 
                    strokeWidth={2} 
                    dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} 
                    activeDot={{ r: 6 }} 
                    label={{ position: 'top', fill: '#334155', fontSize: 10, dy: -5, formatter: (v: any) => `${v}%` }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="forecast-card" style={{ padding: '20px' }}>
            <h3 className="forecast-card-title" style={{ marginBottom: '8px' }}>Utilization by Department</h3>
            <div className="dept-progress-list">
              <div className="dept-progress-item">
                <div className="dept-progress-header">
                  <span className="dept-progress-label">IT</span>
                  <span className="dept-progress-value">82%</span>
                </div>
                <div className="dept-progress-track">
                  <div className="dept-progress-fill" style={{ width: '82%', backgroundColor: '#2563eb' }}></div>
                </div>
              </div>
              <div className="dept-progress-item">
                <div className="dept-progress-header">
                  <span className="dept-progress-label">Design</span>
                  <span className="dept-progress-value">74%</span>
                </div>
                <div className="dept-progress-track">
                  <div className="dept-progress-fill" style={{ width: '74%', backgroundColor: '#10b981' }}></div>
                </div>
              </div>
              <div className="dept-progress-item">
                <div className="dept-progress-header">
                  <span className="dept-progress-label">Quality</span>
                  <span className="dept-progress-value">65%</span>
                </div>
                <div className="dept-progress-track">
                  <div className="dept-progress-fill" style={{ width: '65%', backgroundColor: '#f59e0b' }}></div>
                </div>
              </div>
              <div className="dept-progress-item">
                <div className="dept-progress-header">
                  <span className="dept-progress-label">Operations</span>
                  <span className="dept-progress-value">60%</span>
                </div>
                <div className="dept-progress-track">
                  <div className="dept-progress-fill" style={{ width: '60%', backgroundColor: '#a855f7' }}></div>
                </div>
              </div>
              <div className="dept-progress-item">
                <div className="dept-progress-header">
                  <span className="dept-progress-label">HR</span>
                  <span className="dept-progress-value">45%</span>
                </div>
                <div className="dept-progress-track">
                  <div className="dept-progress-fill" style={{ width: '45%', backgroundColor: '#ef4444' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="forecast-card" style={{ padding: '20px' }}>
            <h3 className="forecast-card-title" style={{ marginBottom: '16px' }}>Resource Availability</h3>
            <div className="availability-grid">
              <div className="availability-item">
                <span className="availability-value" style={{ color: '#10b981' }}>18</span>
                <span className="availability-label">Available Now</span>
              </div>
              <div className="availability-item">
                <span className="availability-value" style={{ color: '#f59e0b' }}>8</span>
                <span className="availability-label">Available Soon</span>
              </div>
              <div className="availability-item">
                <span className="availability-value" style={{ color: '#ef4444' }}>60</span>
                <span className="availability-label">Fully Allocated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcePlanning;
