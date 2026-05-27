import React from 'react';
import { 
  FileText, 
  CircleDollarSign, 
  Clock, 
  CheckCircle2, 
  Truck,
  XCircle,
  Search,
  ChevronDown,
  Upload,
  Plus,
  Eye,
  MoreVertical,
  ArrowUp,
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
import './PurchaseOrders.css';
import './Employees.css'; // Reusing some base layout classes

const poData = [
  {
    poNo: 'PO-2024-0012',
    vendor: 'Global Supplies Inc.',
    poDate: 'May 29, 2024',
    expectedDate: 'Jun 05, 2024',
    totalAmount: '$18,750.00',
    status: 'Approved',
    paymentStatus: 'Pending',
    received: 50
  },
  {
    poNo: 'PO-2024-0011',
    vendor: 'Tech Solutions Ltd.',
    poDate: 'May 28, 2024',
    expectedDate: 'Jun 03, 2024',
    totalAmount: '$24,560.00',
    status: 'Approved',
    paymentStatus: 'Partial',
    received: 25
  },
  {
    poNo: 'PO-2024-0010',
    vendor: 'ABC Manufacturing',
    poDate: 'May 27, 2024',
    expectedDate: 'May 31, 2024',
    totalAmount: '$12,450.00',
    status: 'Received',
    paymentStatus: 'Paid',
    received: 100
  },
  {
    poNo: 'PO-2024-0009',
    vendor: 'Office World',
    poDate: 'May 25, 2024',
    expectedDate: 'May 30, 2024',
    totalAmount: '$8,900.00',
    status: 'Approved',
    paymentStatus: 'Pending',
    received: 0
  },
  {
    poNo: 'PO-2024-0008',
    vendor: 'Industrial Parts Co.',
    poDate: 'May 22, 2024',
    expectedDate: 'May 29, 2024',
    totalAmount: '$15,680.00',
    status: 'Pending',
    paymentStatus: 'Pending',
    received: 0
  },
  {
    poNo: 'PO-2024-0007',
    vendor: 'Energy Provider Co.',
    poDate: 'May 20, 2024',
    expectedDate: 'May 27, 2024',
    totalAmount: '$22,780.00',
    status: 'Cancelled',
    paymentStatus: '-',
    received: 0
  },
];

const donutData = [
  { name: 'Approved', value: 198540, color: '#10b981' },
  { name: 'Pending', value: 126780, color: '#f59e0b' },
  { name: 'Received', value: 47240, color: '#3b82f6' },
  { name: 'Cancelled', value: 12450, color: '#ef4444' },
];

const PurchaseOrders: React.FC = () => {
  const columns = [
    { key: 'poNo', label: 'PO No.' },
    { key: 'vendor', label: 'Vendor' },
    { key: 'poDate', label: 'PO Date' },
    { key: 'expectedDate', label: 'Expected Date' },
    { key: 'totalAmount', label: 'Total Amount' },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => {
        let variant: 'success' | 'warning' | 'danger' | 'info' | 'default' = 'default';
        if (row.status === 'Approved') variant = 'success';
        if (row.status === 'Pending') variant = 'warning';
        if (row.status === 'Received') variant = 'info';
        if (row.status === 'Cancelled') variant = 'danger';
        return <Badge variant={variant}>{row.status}</Badge>;
      }
    },
    { 
      key: 'paymentStatus', 
      label: 'Payment Status',
      render: (row: any) => {
        let className = 'payment-status-none';
        if (row.paymentStatus === 'Pending') className = 'payment-status-pending';
        if (row.paymentStatus === 'Partial') className = 'payment-status-partial';
        if (row.paymentStatus === 'Paid') className = 'payment-status-paid';
        return <span className={`payment-status-text ${className}`}>{row.paymentStatus}</span>;
      }
    },
    { 
      key: 'received', 
      label: 'Received',
      render: (row: any) => (
        <div className="received-progress-container">
          <span className="received-progress-text">{row.received}%</span>
          <div className="received-progress-bar">
            <div 
              className="received-progress-fill" 
              style={{ 
                width: `${row.received}%`, 
                backgroundColor: row.received === 100 ? '#10b981' : (row.received > 0 ? '#3b82f6' : '#e2e8f0') 
              }}
            ></div>
          </div>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
          <button className="action-btn">
            <Eye size={16} />
          </button>
          <button className="action-btn">
            <MoreVertical size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="po-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Purchase Orders</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Supply Chain</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Purchase Orders</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Upload size={16} /> Import
          </button>
          <button className="btn-secondary">
            Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            <Plus size={16} /> New Purchase Order
          </button>
        </div>
      </div>

      <div className="po-metrics-grid">
        <MetricCard
          title="Total POs (This Month)"
          value="36"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 12.5% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<FileText size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Total PO Amount"
          value="$384,560.00"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 10.3% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<CircleDollarSign size={24} />}
          iconBgColor="#f0fdf4"
          iconColor="#22c55e"
        />
        <MetricCard
          title="Pending POs"
          value="14"
          subtext={<span style={{ color: '#64748b' }}>$126,780.00</span>}
          icon={<Clock size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="Approved POs"
          value="18"
          subtext={<span style={{ color: '#64748b' }}>$198,540.00</span>}
          icon={<CheckCircle2 size={24} />}
          iconBgColor="#dcfce7"
          iconColor="#16a34a"
        />
        <MetricCard
          title="Received POs"
          value="24"
          subtext={<span style={{ color: '#64748b' }}>$295,230.00</span>}
          icon={<Truck size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="Cancelled POs"
          value="2"
          subtext={<span style={{ color: '#64748b' }}>$12,450.00</span>}
          icon={<XCircle size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
      </div>

      <div className="po-content">
        <div className="po-main">
          <div className="filters-section" style={{ gridTemplateColumns: '1fr auto auto auto' }}>
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search by PO no., vendor, item..." />
            </div>
            
            <div className="filter-group">
              <label className="filter-label">Vendor</label>
              <select className="filter-select">
                <option>All Vendors</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Status</label>
              <select className="filter-select">
                <option>All Status</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">PO Date Range</label>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <select className="filter-select" style={{ paddingRight: '40px', minWidth: '220px' }}>
                  <option>May 1, 2024 - May 31, 2024</option>
                </select>
                <button className="calendar-icon-btn" style={{ marginLeft: '-32px', zIndex: 1, position: 'relative' }}>
                  <CalendarDays size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="table-section">
            <Table 
              columns={columns} 
              data={poData} 
              totalEntries={36} 
            />
          </div>
        </div>

        <div className="po-sidebar">
          <div className="chart-card">
            <h3 className="chart-title">PO Summary</h3>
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
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Total</div>
                  <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#1e293b' }}>
                    $384,560
                  </div>
                </div>
              </div>
              
              <div className="donut-legend" style={{ marginTop: 0, flex: 1 }}>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
                    Approved
                  </div>
                  <div className="legend-value">$198,540.00 (51.7%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></div>
                    Pending
                  </div>
                  <div className="legend-value">$126,780.00 (33.0%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></div>
                    Received
                  </div>
                  <div className="legend-value">$47,240.00 (12.3%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#ef4444' }}></div>
                    Cancelled
                  </div>
                  <div className="legend-value">$12,450.00 (3.2%)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title" style={{ marginBottom: '8px' }}>Top Vendors (This Month)</h3>
            <div className="top-vendors-list">
              <div className="vendor-item">
                <span className="vendor-rank">1</span>
                <span className="vendor-name">Global Supplies Inc.</span>
                <span className="vendor-amount">$68,750.00</span>
              </div>
              <div className="vendor-item">
                <span className="vendor-rank">2</span>
                <span className="vendor-name">Tech Solutions Ltd.</span>
                <span className="vendor-amount">$54,560.00</span>
              </div>
              <div className="vendor-item">
                <span className="vendor-rank">3</span>
                <span className="vendor-name">ABC Manufacturing</span>
                <span className="vendor-amount">$46,200.00</span>
              </div>
              <div className="vendor-item">
                <span className="vendor-rank">4</span>
                <span className="vendor-name">Industrial Parts Co.</span>
                <span className="vendor-amount">$38,120.00</span>
              </div>
              <div className="vendor-item">
                <span className="vendor-rank">5</span>
                <span className="vendor-name">Office World</span>
                <span className="vendor-amount">$28,900.00</span>
              </div>
            </div>
            
            <a href="#" className="view-report-link" style={{ marginTop: '24px' }}>
              View All Vendors <ArrowUp size={16} style={{ marginLeft: '4px', transform: 'rotate(90deg)' }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrders;
