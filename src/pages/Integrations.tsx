import React, { useState } from 'react';
import { 
  Link2, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  RefreshCw, 
  Plus, 
  Settings, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  PlusCircle
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip,
} from 'recharts';
import MetricCard from '../components/ui/MetricCard';
import './Integrations.css';

const integrationsData = [
  { id: 1, name: 'QuickBooks Online', provider: 'QuickBooks', providerColor: '#10b981', category: 'Accounting', status: 'Connected', lastSync: 'May 20, 2024 10:30 AM', nextSync: 'In 10 mins' },
  { id: 2, name: 'Xero', provider: 'Xero', providerColor: '#0ea5e9', category: 'Accounting', status: 'Connected', lastSync: 'May 20, 2024 09:45 AM', nextSync: 'In 25 mins' },
  { id: 3, name: 'Salesforce', provider: 'Salesforce', providerColor: '#3b82f6', category: 'CRM', status: 'Connected', lastSync: 'May 19, 2024 04:30 PM', nextSync: 'In 1 hour' },
  { id: 4, name: 'Slack', provider: 'Slack', providerColor: '#8b5cf6', category: 'Collaboration', status: 'Pending', lastSync: 'Never', nextSync: 'Setup required' },
  { id: 5, name: 'Microsoft Teams', provider: 'Teams', providerColor: '#6366f1', category: 'Collaboration', status: 'Connected', lastSync: 'May 20, 2024 08:15 AM', nextSync: 'In 15 mins' },
  { id: 6, name: 'Google Workspace', provider: 'Google', providerColor: '#f43f5e', category: 'Productivity', status: 'Connected', lastSync: 'May 20, 2024 07:50 AM', nextSync: 'In 5 mins' },
  { id: 7, name: 'AWS S3', provider: 'AWS', providerColor: '#f59e0b', category: 'Cloud Storage', status: 'Error', lastSync: 'May 18, 2024 11:20 PM', nextSync: 'Retry failed' },
  { id: 8, name: 'Power BI', provider: 'Power BI', providerColor: '#eab308', category: 'Analytics', status: 'Connected', lastSync: 'May 19, 2024 03:10 PM', nextSync: 'In 30 mins' },
  { id: 9, name: 'Twilio', provider: 'Twilio', providerColor: '#ef4444', category: 'Communication', status: 'Pending', lastSync: 'Never', nextSync: 'Configure' },
  { id: 10, name: 'Zapier', provider: 'Zapier', providerColor: '#f97316', category: 'Automation', status: 'Connected', lastSync: 'May 20, 2024 06:45 AM', nextSync: 'In 45 mins' },
];

const healthData = [
  { name: 'Connected', value: 9, color: '#10b981', percent: '75%' },
  { name: 'Pending', value: 2, color: '#f59e0b', percent: '16.7%' },
  { name: 'Error', value: 1, color: '#ef4444', percent: '8.3%' },
];

const recentActivity = [
  { id: 1, text: 'QuickBooks sync completed', time: 'May 20, 2024 10:30 AM', icon: <CheckCircle size={14} />, color: '#10b981', bg: '#ecfdf5' },
  { id: 2, text: 'Salesforce integration updated', time: 'May 19, 2024 04:30 PM', icon: <RefreshCw size={14} />, color: '#3b82f6', bg: '#eff6ff' },
  { id: 3, text: 'AWS S3 connection failed', time: 'May 18, 2024 11:20 PM', icon: <AlertTriangle size={14} />, color: '#ef4444', bg: '#fef2f2' },
  { id: 4, text: 'New integration: Power BI', time: 'May 19, 2024 03:10 PM', icon: <PlusCircle size={14} />, color: '#f59e0b', bg: '#fffbeb' },
  { id: 5, text: 'Slack configuration pending', time: 'May 20, 2024 09:15 AM', icon: <Clock size={14} />, color: '#0ea5e9', bg: '#e0f2fe' },
];

const popularIntegrations = [
  { name: 'QuickBooks', category: 'Accounting', color: '#10b981' },
  { name: 'Salesforce', category: 'CRM', color: '#3b82f6' },
  { name: 'Slack', category: 'Collaboration', color: '#8b5cf6' },
  { name: 'Microsoft Teams', category: 'Collaboration', color: '#6366f1' },
  { name: 'Google Workspace', category: 'Productivity', color: '#f43f5e' },
  { name: 'AWS S3', category: 'Cloud Storage', color: '#f59e0b' },
];

const Integrations: React.FC = () => {
  const getProviderIcon = (name: string, color: string) => (
    <div className="provider-icon" style={{ backgroundColor: color }}>
      {name.charAt(0)}
    </div>
  );

  return (
    <div className="integrations-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Integrations</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Settings</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Integrations</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <RefreshCw size={16} style={{ marginRight: '8px' }} /> Refresh <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            <Plus size={16} style={{ marginRight: '8px' }} /> Add Integration
          </button>
        </div>
      </div>

      <div className="metrics-grid-4">
        <MetricCard
          title="Total Integrations"
          value="12"
          subtext={<span style={{ color: '#64748b' }}>All connected systems</span>}
          icon={<Link2 size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Active"
          value="9"
          subtext={<span style={{ color: '#64748b' }}>75% of total</span>}
          icon={<CheckCircle size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="Pending"
          value="2"
          subtext={<span style={{ color: '#64748b' }}>Awaiting configuration</span>}
          icon={<Clock size={24} />}
          iconBgColor="#fffbeb"
          iconColor="#f59e0b"
        />
        <MetricCard
          title="Error"
          value="1"
          subtext={<span style={{ color: '#64748b' }}>Needs attention</span>}
          icon={<AlertTriangle size={24} />}
          iconBgColor="#fef2f2"
          iconColor="#ef4444"
        />
      </div>

      <div className="integrations-content">
        <div className="integrations-main">
          <div className="table-responsive">
            <table className="integrations-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>#</th>
                  <th>Integration Name</th>
                  <th style={{ textAlign: 'center' }}>Provider</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Last Sync</th>
                  <th>Next Sync</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {integrationsData.map((integration) => (
                  <tr key={integration.id}>
                    <td>{integration.id}</td>
                    <td className="font-medium text-slate-800">{integration.name}</td>
                    <td>
                      <div className="provider-cell">
                        {getProviderIcon(integration.provider, integration.providerColor)}
                      </div>
                    </td>
                    <td className="text-slate-800">{integration.category}</td>
                    <td>
                      <span className={`status-pill ${
                        integration.status === 'Connected' ? 'status-connected' : 
                        integration.status === 'Pending' ? 'status-pending' : 'status-error'
                      }`}>
                        {integration.status}
                      </span>
                    </td>
                    <td className="text-slate-500">{integration.lastSync}</td>
                    <td className="text-slate-500">{integration.nextSync}</td>
                    <td style={{ textAlign: 'center' }}>
                      <div className="action-buttons">
                        <button className="icon-btn">
                          <RefreshCw size={16} />
                        </button>
                        <button className="icon-btn">
                          <Settings size={16} />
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
              Showing 1 to 10 of 12 entries
            </div>
            <div className="pagination-controls">
              <button className="pagination-btn disabled"><ChevronLeft size={16} /></button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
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

        <div className="integrations-sidebar">
          <div className="dashboard-card">
            <h3 className="card-title">Integration Health</h3>
            <div className="health-chart-container">
              <div className="health-chart">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={healthData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {healthData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-center-label">
                  <span className="chart-center-text">12</span>
                  <span className="chart-center-value">Total</span>
                </div>
              </div>
              <div className="health-legend">
                {healthData.map((item, index) => (
                  <div className="health-legend-item" key={index}>
                    <div className="health-legend-left">
                      <div className="health-legend-color" style={{ backgroundColor: item.color }}></div>
                      <span className="health-legend-name">{item.name}</span>
                    </div>
                    <span className="health-legend-value">{item.value} ({item.percent})</span>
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
                    <p className="activity-text">{activity.text}</p>
                    <p className="activity-time">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="view-all-btn" style={{ marginTop: '16px' }}>
              View all activity &rarr;
            </button>
          </div>

          <div className="dashboard-card">
            <h3 className="card-title">Popular Integrations</h3>
            <div className="popular-grid">
              {popularIntegrations.map((item, index) => (
                <div className="popular-item" key={index}>
                  <div className="popular-icon" style={{ color: item.color, backgroundColor: `${item.color}15` }}>
                     {item.name.charAt(0)}
                  </div>
                  <div className="popular-details">
                    <div className="popular-name">{item.name}</div>
                    <div className="popular-category">{item.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Integrations;
