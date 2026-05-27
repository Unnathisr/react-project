import React from 'react';
import { 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Calendar as CalendarIcon,
  ChevronDown,
  Search,
  Filter,
  MoreVertical,
  MinusCircle,
  PieChart as HalfDayIcon,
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
import './Attendance.css';

// Status icons component map
const statusIcons = {
  present: <CheckCircle2 size={18} color="#10b981" />,
  absent: <XCircle size={18} color="#ef4444" />,
  late: <Clock size={18} color="#f59e0b" />,
  halfDay: <HalfDayIcon size={18} color="#3b82f6" />,
  onLeave: <MinusCircle size={18} color="#a855f7" />,
  weeklyOff: <MinusCircle size={18} color="#cbd5e1" />
};

const attendanceData = [
  {
    id: 'EMP-1001',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    department: 'Engineering',
    d1: 'present', d2: 'present', d3: 'present', d4: 'weeklyOff', d5: 'weeklyOff', d6: 'present', d7: 'present', d31: 'present',
    presentDays: 23, absentDays: 2, late: 2, halfDay: 1, leave: 4
  },
  {
    id: 'EMP-1002',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    department: 'Marketing',
    d1: 'present', d2: 'absent', d3: 'late', d4: 'weeklyOff', d5: 'weeklyOff', d6: 'present', d7: 'present', d31: 'present',
    presentDays: 21, absentDays: 3, late: 1, halfDay: 2, leave: 5
  },
  {
    id: 'EMP-1003',
    name: 'Michael Brown',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    department: 'Finance',
    d1: 'present', d2: 'late', d3: 'late', d4: 'weeklyOff', d5: 'weeklyOff', d6: 'late', d7: 'present', d31: 'present',
    presentDays: 22, absentDays: 2, late: 3, halfDay: 1, leave: 3
  },
  {
    id: 'EMP-1004',
    name: 'Emily Johnson',
    avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    department: 'HR',
    d1: 'present', d2: 'present', d3: 'halfDay', d4: 'weeklyOff', d5: 'weeklyOff', d6: 'present', d7: 'absent', d31: 'present',
    presentDays: 20, absentDays: 4, late: 2, halfDay: 1, leave: 4
  },
  {
    id: 'EMP-1005',
    name: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
    department: 'Engineering',
    d1: 'present', d2: 'late', d3: 'present', d4: 'weeklyOff', d5: 'weeklyOff', d6: 'present', d7: 'present', d31: 'present',
    presentDays: 24, absentDays: 1, late: 1, halfDay: 1, leave: 4
  },
  {
    id: 'EMP-1006',
    name: 'Sarah Taylor',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024e',
    department: 'Sales',
    d1: 'present', d2: 'late', d3: 'present', d4: 'weeklyOff', d5: 'weeklyOff', d6: 'present', d7: 'present', d31: 'present',
    presentDays: 19, absentDays: 5, late: 2, halfDay: 2, leave: 3
  },
];

const donutData = [
  { name: 'Present', value: 478, color: '#10b981' },
  { name: 'Absent', value: 102, color: '#ef4444' },
  { name: 'Late', value: 45, color: '#f59e0b' },
  { name: 'On Leave', value: 23, color: '#a855f7' },
  { name: 'Half Day', value: 10, color: '#3b82f6' },
];

const Attendance: React.FC = () => {
  const DateColumnHeader = ({ date, day }: { date: string, day: string }) => (
    <div style={{ textAlign: 'center', lineHeight: '1.2' }}>
      <div style={{ fontSize: '13px', fontWeight: 600 }}>{date}</div>
      <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 'normal' }}>{day}</div>
    </div>
  );

  const columns = [
    {
      key: 'rowIndex',
      label: '#',
      render: (row: any) => attendanceData.findIndex(e => e.id === row.id) + 1
    },
    { key: 'id', label: 'Employee ID' },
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
    { key: 'd1', label: <DateColumnHeader date="May 1" day="Wed" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d1 as keyof typeof statusIcons]}</div> },
    { key: 'd2', label: <DateColumnHeader date="May 2" day="Thu" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d2 as keyof typeof statusIcons]}</div> },
    { key: 'd3', label: <DateColumnHeader date="May 3" day="Fri" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d3 as keyof typeof statusIcons]}</div> },
    { key: 'd4', label: <DateColumnHeader date="May 4" day="Sat" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d4 as keyof typeof statusIcons]}</div> },
    { key: 'd5', label: <DateColumnHeader date="May 5" day="Sun" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d5 as keyof typeof statusIcons]}</div> },
    { key: 'd6', label: <DateColumnHeader date="May 6" day="Mon" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d6 as keyof typeof statusIcons]}</div> },
    { key: 'd7', label: <DateColumnHeader date="May 7" day="Tue" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d7 as keyof typeof statusIcons]}</div> },
    { key: 'spacer', label: '..', render: () => <div className="status-icon-cell">..</div> },
    { key: 'd31', label: <DateColumnHeader date="May 31" day="Fri" />, render: (row: any) => <div className="status-icon-cell">{statusIcons[row.d31 as keyof typeof statusIcons]}</div> },
    { key: 'presentDays', label: 'Present Days', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.presentDays}</div> },
    { key: 'absentDays', label: 'Absent Days', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.absentDays}</div> },
    { key: 'late', label: 'Late', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.late}</div> },
    { key: 'halfDay', label: 'Half Day', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.halfDay}</div> },
    { key: 'leave', label: 'Leave', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.leave}</div> },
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
    <div className="attendance-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Attendance</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>HR</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Attendance</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            May 1, 2024 - May 31, 2024 <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-secondary">
            Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            Mark Attendance
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="Total Employees"
          value="648"
          subtext={<span style={{ color: '#64748b' }}>All Employees</span>}
          icon={<Users size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Present"
          value="478"
          subtext={<span style={{ color: '#10b981', fontWeight: 500 }}>73.8%</span>}
          icon={<CheckCircle2 size={24} />}
          iconBgColor="#f0fdf4"
          iconColor="#22c55e"
        />
        <MetricCard
          title="Absent"
          value="102"
          subtext={<span style={{ color: '#64748b' }}>15.7%</span>}
          icon={<XCircle size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
        <MetricCard
          title="Late"
          value="45"
          subtext={<span style={{ color: '#64748b' }}>6.9%</span>}
          icon={<Clock size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
        <MetricCard
          title="On Leave"
          value="23"
          subtext={<span style={{ color: '#64748b' }}>3.6%</span>}
          icon={<CalendarIcon size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
      </div>

      <div className="attendance-content">
        <div className="attendance-main">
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
              <label className="filter-label">Status</label>
              <select className="filter-select">
                <option>All Status</option>
              </select>
            </div>

            <button className="btn-filter">
              <Filter size={16} /> Filters
            </button>
          </div>

          <div className="table-section">
            <Table 
              columns={columns} 
              data={attendanceData} 
              totalEntries={648} 
            />
            <div className="table-legend-container">
              <div className="table-legend-item">
                <CheckCircle2 size={16} color="#10b981" /> Present
              </div>
              <div className="table-legend-item">
                <XCircle size={16} color="#ef4444" /> Absent
              </div>
              <div className="table-legend-item">
                <Clock size={16} color="#f59e0b" /> Late
              </div>
              <div className="table-legend-item">
                <HalfDayIcon size={16} color="#3b82f6" /> Half Day
              </div>
              <div className="table-legend-item">
                <MinusCircle size={16} color="#a855f7" /> On Leave
              </div>
              <div className="table-legend-item">
                <MinusCircle size={16} color="#cbd5e1" /> Weekly Off
              </div>
            </div>
          </div>
        </div>

        <div className="attendance-sidebar">
          <div className="chart-card">
            <h3 className="chart-title">Attendance Summary</h3>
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
                <div style={{ fontSize: '12px', color: '#64748b' }}>Employees</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1e293b' }}>
                  648
                </div>
              </div>
            </div>
            
            <div className="donut-legend">
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
                  Present
                </div>
                <div className="legend-value">478 (73.8%)</div>
              </div>
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#ef4444' }}></div>
                  Absent
                </div>
                <div className="legend-value">102 (15.7%)</div>
              </div>
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></div>
                  Late
                </div>
                <div className="legend-value">45 (6.9%)</div>
              </div>
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#a855f7' }}></div>
                  On Leave
                </div>
                <div className="legend-value">23 (3.6%)</div>
              </div>
              <div className="legend-item">
                <div className="legend-label">
                  <div className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></div>
                  Half Day
                </div>
                <div className="legend-value">10 (2.0%)</div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Department Wise Attendance</h3>
            <div className="attendance-progress-list">
              <div className="attendance-progress-item">
                <div className="attendance-progress-header">
                  <span className="attendance-progress-label">Engineering</span>
                  <span className="attendance-progress-value">78.2%</span>
                </div>
                <div className="attendance-progress-track">
                  <div className="attendance-progress-fill" style={{ width: '78.2%', backgroundColor: '#2563eb' }}></div>
                </div>
              </div>
              <div className="attendance-progress-item">
                <div className="attendance-progress-header">
                  <span className="attendance-progress-label">Marketing</span>
                  <span className="attendance-progress-value">72.1%</span>
                </div>
                <div className="attendance-progress-track">
                  <div className="attendance-progress-fill" style={{ width: '72.1%', backgroundColor: '#10b981' }}></div>
                </div>
              </div>
              <div className="attendance-progress-item">
                <div className="attendance-progress-header">
                  <span className="attendance-progress-label">Finance</span>
                  <span className="attendance-progress-value">75.3%</span>
                </div>
                <div className="attendance-progress-track">
                  <div className="attendance-progress-fill" style={{ width: '75.3%', backgroundColor: '#f59e0b' }}></div>
                </div>
              </div>
              <div className="attendance-progress-item">
                <div className="attendance-progress-header">
                  <span className="attendance-progress-label">HR</span>
                  <span className="attendance-progress-value">70.8%</span>
                </div>
                <div className="attendance-progress-track">
                  <div className="attendance-progress-fill" style={{ width: '70.8%', backgroundColor: '#a855f7' }}></div>
                </div>
              </div>
              <div className="attendance-progress-item">
                <div className="attendance-progress-header">
                  <span className="attendance-progress-label">Sales</span>
                  <span className="attendance-progress-value">69.4%</span>
                </div>
                <div className="attendance-progress-track">
                  <div className="attendance-progress-fill" style={{ width: '69.4%', backgroundColor: '#cbd5e1' }}></div>
                </div>
              </div>
            </div>
            
            <a href="#" className="view-report-link">
              View full report <ArrowRight size={16} style={{ marginLeft: '4px' }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
