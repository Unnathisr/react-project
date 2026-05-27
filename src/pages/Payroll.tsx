import React from 'react';
import { 
  CreditCard, 
  Banknote, 
  Receipt, 
  Coins, 
  Users, 
  ChevronDown,
  Search,
  Filter,
  MoreVertical,
  ArrowUp
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import MetricCard from '../components/ui/MetricCard';
import Table from '../components/ui/Table';
import Badge from '../components/ui/Badge';
import './Payroll.css';
// Reusing some global layout styles from Employees if needed, but redefining specific ones in Payroll.css

const payrollData = [
  {
    id: 'EMP-1001',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    basicSalary: '$6,000.00',
    allowances: '$1,200.00',
    deductions: '$600.00',
    taxes: '$900.00',
    netPay: '$5,700.00',
    paymentDate: 'May 31, 2024',
    status: 'Paid',
  },
  {
    id: 'EMP-1002',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    basicSalary: '$7,500.00',
    allowances: '$1,500.00',
    deductions: '$750.00',
    taxes: '$1,125.00',
    netPay: '$7,125.00',
    paymentDate: 'May 31, 2024',
    status: 'Paid',
  },
  {
    id: 'EMP-1003',
    name: 'Michael Brown',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    basicSalary: '$5,200.00',
    allowances: '$800.00',
    deductions: '$520.00',
    taxes: '$780.00',
    netPay: '$4,700.00',
    paymentDate: 'May 31, 2024',
    status: 'Paid',
  },
  {
    id: 'EMP-1004',
    name: 'Emily Johnson',
    avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    basicSalary: '$4,800.00',
    allowances: '$700.00',
    deductions: '$480.00',
    taxes: '$720.00',
    netPay: '$4,300.00',
    paymentDate: 'May 31, 2024',
    status: 'Paid',
  },
  {
    id: 'EMP-1005',
    name: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    basicSalary: '$6,600.00',
    allowances: '$1,000.00',
    deductions: '$660.00',
    taxes: '$1,020.00',
    netPay: '$6,100.00',
    paymentDate: 'May 31, 2024',
    status: 'Paid',
  },
  {
    id: 'EMP-1006',
    name: 'Sarah Taylor',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e',
    basicSalary: '$4,500.00',
    allowances: '$600.00',
    deductions: '$450.00',
    taxes: '$675.00',
    netPay: '$3,975.00',
    paymentDate: 'May 31, 2024',
    status: 'Paid',
  },
];

const donutData = [
  { name: 'Net Pay', value: 196450, color: '#10b981' },
  { name: 'Deductions', value: 28560, color: '#f59e0b' },
  { name: 'Taxes', value: 20670, color: '#ef4444' },
];

const barData = [
  { name: 'Basic Salary', value: 200000, fill: '#3b82f6' },
  { name: 'Allowances', value: 50000, fill: '#10b981' },
  { name: 'Deductions', value: 28560, fill: '#f59e0b' },
  { name: 'Taxes', value: 20670, fill: '#ef4444' },
  { name: 'Net Pay', value: 196450, fill: '#8b5cf6' },
];

const Payroll: React.FC = () => {
  const columns = [
    {
      key: 'rowIndex',
      label: '#',
      render: (row: any) => payrollData.findIndex(e => e.id === row.id) + 1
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
    { key: 'basicSalary', label: 'Basic Salary' },
    { key: 'allowances', label: 'Allowances' },
    { key: 'deductions', label: 'Deductions' },
    { key: 'taxes', label: 'Taxes' },
    { key: 'netPay', label: 'Net Pay' },
    { key: 'paymentDate', label: 'Payment Date' },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => (
        <Badge variant={row.status === 'Paid' ? 'success' : 'warning'}>{row.status}</Badge>
      )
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
    <div className="payroll-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Payroll</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>HR</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Payroll</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            May 2024 Payroll <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-secondary">
            Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            Run Payroll
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="Total Payroll (This Month)"
          value="$245,680.00"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 12.5% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<CreditCard size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#9333ea"
        />
        <MetricCard
          title="Net Pay"
          value="$196,450.00"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 11.0% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<Banknote size={24} />}
          iconBgColor="#dcfce7"
          iconColor="#16a34a"
        />
        <MetricCard
          title="Deductions"
          value="$28,560.00"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 9.3% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<Receipt size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#ea580c"
        />
        <MetricCard
          title="Taxes"
          value="$20,670.00"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 8.5% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<Coins size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#dc2626"
        />
        <MetricCard
          title="Employees Processed"
          value="612"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 5.7% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<Users size={24} />}
          iconBgColor="#e0f2fe"
          iconColor="#0284c7"
        />
      </div>

      <div className="payroll-content">
        <div className="payroll-main">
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
              <label className="filter-label">Payment Type</label>
              <select className="filter-select">
                <option>All</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Status</label>
              <select className="filter-select">
                <option>All</option>
              </select>
            </div>

            <button className="btn-filter">
              <Filter size={16} /> Filters
            </button>
          </div>

          <div className="table-section">
            <Table 
              columns={columns} 
              data={payrollData} 
              totalEntries={612} 
            />
          </div>
        </div>

        <div className="payroll-sidebar">
          <div className="chart-card">
            <h3 className="chart-title">Payroll Summary</h3>
            <div style={{ height: '180px', position: 'relative' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => `$${value.toLocaleString()}`} />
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
                <div style={{ fontSize: '12px', color: '#64748b' }}>Total</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1e293b' }}>
                  $245,680.00
                </div>
              </div>
            </div>
            
            <div className="donut-legend">
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
                  Net Pay
                </div>
                <div className="legend-value">$196,450.00 (79.9%)</div>
              </div>
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></div>
                  Deductions
                </div>
                <div className="legend-value">$28,560.00 (11.6%)</div>
              </div>
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#ef4444' }}></div>
                  Taxes
                </div>
                <div className="legend-value">$20,670.00 (8.4%)</div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Payroll Distribution</h3>
            <div className="bar-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b' }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />
                  <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(value: any) => `$${value.toLocaleString()}`} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={20}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payroll;
