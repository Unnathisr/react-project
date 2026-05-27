import React from 'react';
import { 
  FolderKanban, 
  Workflow, 
  CheckCircle2, 
  PauseCircle, 
  XCircle,
  Search,
  ChevronDown,
  Plus,
  MoreVertical,
  Filter,
  ArrowRight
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
import './ProjectsList.css';
import './Employees.css'; // Reusing base layout classes

const projectData = [
  {
    id: 'PRJ-1001',
    projectName: 'ERP Implementation',
    client: 'TechNova Solutions',
    department: 'IT',
    manager: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    startDate: 'Jan 15, 2024',
    endDate: 'Aug 30, 2024',
    budget: '$1,250,000',
    progress: 75,
    status: 'In Progress'
  },
  {
    id: 'PRJ-1002',
    projectName: 'Website Redesign',
    client: 'BrandCare Inc.',
    department: 'Marketing',
    manager: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    startDate: 'Feb 01, 2024',
    endDate: 'May 15, 2024',
    budget: '$180,000',
    progress: 100,
    status: 'Completed'
  },
  {
    id: 'PRJ-1003',
    projectName: 'Mobile App Development',
    client: 'Finovate Ltd.',
    department: 'IT',
    manager: 'Michael Brown',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    startDate: 'Mar 10, 2024',
    endDate: 'Sep 10, 2024',
    budget: '$950,000',
    progress: 45,
    status: 'In Progress'
  },
  {
    id: 'PRJ-1004',
    projectName: 'Warehouse Expansion',
    client: 'Global Supplies',
    department: 'Operations',
    manager: 'Emily Johnson',
    avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    startDate: 'Jan 20, 2024',
    endDate: 'Dec 20, 2024',
    budget: '$2,500,000',
    progress: 30,
    status: 'In Progress'
  },
  {
    id: 'PRJ-1005',
    projectName: 'HRMS Integration',
    client: 'PeopleFirst Co.',
    department: 'HR',
    manager: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    startDate: 'Apr 05, 2024',
    endDate: 'Jul 30, 2024',
    budget: '$420,000',
    progress: 60,
    status: 'In Progress'
  },
  {
    id: 'PRJ-1006',
    projectName: 'Data Warehouse Setup',
    client: 'DataBridge LLC',
    department: 'IT',
    manager: 'Sarah Taylor',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e',
    startDate: 'May 01, 2024',
    endDate: 'Oct 31, 2024',
    budget: '$650,000',
    progress: 20,
    status: 'On Hold'
  },
  {
    id: 'PRJ-1007',
    projectName: 'Office Renovation',
    client: 'Internal Project',
    department: 'Administration',
    manager: 'Robert Garcia',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024f',
    startDate: 'Feb 15, 2024',
    endDate: 'Apr 30, 2024',
    budget: '$350,000',
    progress: 100,
    status: 'Completed'
  },
  {
    id: 'PRJ-1008',
    projectName: 'Cloud Migration',
    client: 'SoftPeak Inc.',
    department: 'IT',
    manager: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    startDate: 'Jun 01, 2024',
    endDate: 'Dec 15, 2024',
    budget: '$1,200,000',
    progress: 10,
    status: 'On Hold'
  }
];

const donutData = [
  { name: 'In Progress', value: 14, color: '#3b82f6' },
  { name: 'Completed', value: 6, color: '#10b981' },
  { name: 'On Hold', value: 2, color: '#f59e0b' },
  { name: 'Cancelled', value: 2, color: '#ef4444' },
];

const ProjectsList: React.FC = () => {
  const columns = [
    { 
      key: 'rowIndex', 
      label: '#',
      render: (row: any) => projectData.findIndex(e => e.id === row.id) + 1
    },
    { key: 'id', label: 'Project Code' },
    { key: 'projectName', label: 'Project Name' },
    { key: 'client', label: 'Client' },
    { key: 'department', label: 'Department' },
    { 
      key: 'manager', 
      label: 'Project Manager',
      render: (row: any) => (
        <div className="manager-cell">
          <img src={row.avatar} alt={row.manager} className="manager-avatar" />
          <span className="manager-name">{row.manager}</span>
        </div>
      )
    },
    { key: 'startDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    { key: 'budget', label: 'Budget' },
    { 
      key: 'progress', 
      label: 'Progress',
      render: (row: any) => {
        let color = '#3b82f6';
        if (row.progress === 100) color = '#10b981';
        else if (row.status === 'On Hold') color = '#f59e0b';
        else if (row.status === 'Cancelled') color = '#ef4444';
        
        return (
          <div className="project-progress-container">
            <div className="project-progress-bar">
              <div 
                className="project-progress-fill" 
                style={{ width: `${row.progress}%`, backgroundColor: color }}
              ></div>
            </div>
            <span className="project-progress-text">{row.progress}%</span>
          </div>
        );
      }
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => {
        let variant: 'success' | 'warning' | 'danger' | 'info' | 'default' = 'default';
        if (row.status === 'Completed') variant = 'success';
        if (row.status === 'On Hold') variant = 'warning';
        if (row.status === 'Cancelled') variant = 'danger';
        if (row.status === 'In Progress') variant = 'info';
        return <div style={{ display: 'flex' }}><Badge variant={variant}>{row.status}</Badge></div>;
      }
    },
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
    <div className="projects-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Projects List</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Projects</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Projects List</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            <Plus size={16} /> Add Project
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="Total Projects"
          value="24"
          subtext={<span style={{ color: '#64748b' }}>All projects</span>}
          icon={<FolderKanban size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="In Progress"
          value="14"
          subtext={<span style={{ color: '#64748b' }}>58.3% of total</span>}
          icon={<Workflow size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="Completed"
          value="6"
          subtext={<span style={{ color: '#64748b' }}>25% of total</span>}
          icon={<CheckCircle2 size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="On Hold"
          value="2"
          subtext={<span style={{ color: '#64748b' }}>8.3% of total</span>}
          icon={<PauseCircle size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
        <MetricCard
          title="Cancelled"
          value="2"
          subtext={<span style={{ color: '#64748b' }}>8.3% of total</span>}
          icon={<XCircle size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
      </div>

      <div className="projects-content">
        <div className="projects-main">
          <div className="filters-section" style={{ gridTemplateColumns: '1fr auto auto auto auto auto' }}>
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search by project name, code, manager..." />
            </div>
            
            <div className="filter-group">
              <label className="filter-label">Project Status</label>
              <select className="filter-select">
                <option>All Status</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Department</label>
              <select className="filter-select">
                <option>All Departments</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Project Manager</label>
              <select className="filter-select">
                <option>All Managers</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Client</label>
              <select className="filter-select">
                <option>All Clients</option>
              </select>
            </div>

            <button className="btn-filter">
              <Filter size={16} /> Filters
            </button>
          </div>

          <div className="table-section">
            <Table 
              columns={columns} 
              data={projectData} 
              totalEntries={24} 
            />
          </div>
        </div>

        <div className="projects-sidebar">
          <div className="chart-card">
            <h3 className="chart-title">Projects by Status</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '130px', height: '130px', position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => `${value} Projects`} />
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
                    24
                  </div>
                </div>
              </div>
              
              <div className="donut-legend" style={{ marginTop: 0, flex: 1, gap: '12px' }}>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></div>
                    In Progress
                  </div>
                  <div className="legend-value">14 (58.3%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
                    Completed
                  </div>
                  <div className="legend-value">6 (25%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></div>
                    On Hold
                  </div>
                  <div className="legend-value">2 (8.3%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#ef4444' }}></div>
                    Cancelled
                  </div>
                  <div className="legend-value">2 (8.3%)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Budget vs Actual (YTD)</h3>
            <div className="budget-stats">
              <div className="budget-stat-item">
                <span className="budget-stat-value">$8,450,000</span>
                <span className="budget-stat-label">Total Budget</span>
              </div>
              <div className="budget-stat-item" style={{ alignItems: 'flex-end' }}>
                <span className="budget-stat-value">$5,940,000</span>
                <span className="budget-stat-label">Total Actual</span>
              </div>
            </div>
            
            <div className="budget-progress-container">
              <div className="budget-progress-bar">
                <div className="budget-progress-fill" style={{ width: '70.3%' }}></div>
              </div>
              <span className="budget-progress-text">70.3%</span>
            </div>

            <div className="budget-remaining">
              <span className="budget-stat-label">Remaining Budget</span>
              <span className="budget-stat-value" style={{ fontSize: '14px' }}>$2,510,000</span>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title" style={{ marginBottom: '8px' }}>Top Projects by Budget</h3>
            <div className="vendors-top-list">
              <div className="vendors-top-item">
                <span className="vendors-top-rank">1</span>
                <span className="vendors-top-name">Warehouse Expansion</span>
                <span className="vendors-top-amount">$2,500,000</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">2</span>
                <span className="vendors-top-name">ERP Implementation</span>
                <span className="vendors-top-amount">$1,250,000</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">3</span>
                <span className="vendors-top-name">Cloud Migration</span>
                <span className="vendors-top-amount">$1,200,000</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">4</span>
                <span className="vendors-top-name">Mobile App Development</span>
                <span className="vendors-top-amount">$950,000</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">5</span>
                <span className="vendors-top-name">Data Warehouse Setup</span>
                <span className="vendors-top-amount">$650,000</span>
              </div>
            </div>
            
            <a href="#" className="view-report-link" style={{ marginTop: '24px' }}>
              View all projects <ArrowRight size={16} style={{ marginLeft: '4px' }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsList;
