import React from 'react';
import { 
  User, 
  ShieldCheck, 
  UserPlus, 
  Wallet, 
  FileCheck,
  Search,
  ChevronDown,
  Upload,
  Download,
  Plus,
  MoreVertical,
  Filter,
  ArrowUp,
  Star,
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
import './Vendors.css';
import './Employees.css'; // Reusing base layout classes

const vendorData = [
  {
    id: 'VEN-1001',
    vendorName: 'Global Supplies Inc.',
    category: 'Raw Materials',
    contactPerson: 'John Anderson',
    email: 'john@globalsupplies.com',
    phone: '+1 (555) 123-4567',
    country: 'USA',
    rating: 4.8,
    status: 'Active'
  },
  {
    id: 'VEN-1002',
    vendorName: 'Tech Solutions Ltd.',
    category: 'Electronics',
    contactPerson: 'Michael Chen',
    email: 'michael@techsolutions.com',
    phone: '+1 (555) 234-5678',
    country: 'USA',
    rating: 4.5,
    status: 'Active'
  },
  {
    id: 'VEN-1003',
    vendorName: 'ABC Manufacturing',
    category: 'Machinery',
    contactPerson: 'Robert Wilson',
    email: 'robert@abcmfg.com',
    phone: '+1 (555) 345-6789',
    country: 'Germany',
    rating: 4.2,
    status: 'Active'
  },
  {
    id: 'VEN-1004',
    vendorName: 'Industrial Parts Co.',
    category: 'Industrial Supplies',
    contactPerson: 'David Brown',
    email: 'david@industrialparts.com',
    phone: '+1 (555) 456-7890',
    country: 'Japan',
    rating: 4.0,
    status: 'Active'
  },
  {
    id: 'VEN-1005',
    vendorName: 'Office World',
    category: 'Office Supplies',
    contactPerson: 'Emily Davis',
    email: 'emily@officeworld.com',
    phone: '+1 (555) 567-8901',
    country: 'UK',
    rating: 4.6,
    status: 'Active'
  },
  {
    id: 'VEN-1006',
    vendorName: 'Energy Provider Co.',
    category: 'Utilities',
    contactPerson: 'James Taylor',
    email: 'james@energyprovider.com',
    phone: '+1 (555) 678-9012',
    country: 'Canada',
    rating: 4.1,
    status: 'Inactive'
  },
];

const donutData = [
  { name: 'Raw Materials', value: 85450, color: '#10b981' },
  { name: 'Electronics', value: 62300, color: '#f97316' },
  { name: 'Machinery', value: 48600, color: '#3b82f6' },
  { name: 'Industrial Supplies', value: 28750, color: '#a855f7' },
  { name: 'Office Supplies', value: 15650, color: '#eab308' },
  { name: 'Utilities', value: 8000, color: '#0ea5e9' },
];

const Vendors: React.FC = () => {
  const columns = [
    { 
      key: 'rowIndex', 
      label: '#',
      render: (row: any) => vendorData.findIndex(e => e.id === row.id) + 1
    },
    { key: 'id', label: 'Vendor Code' },
    { key: 'vendorName', label: 'Vendor Name' },
    { key: 'category', label: 'Category' },
    { key: 'contactPerson', label: 'Contact Person' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'country', label: 'Country' },
    { 
      key: 'rating', 
      label: 'Rating',
      render: (row: any) => (
        <div className="rating-cell">
          <Star size={14} color="#f59e0b" fill="#f59e0b" />
          {row.rating}
        </div>
      )
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => (
        <span className={row.status === 'Active' ? 'vendor-status-active' : 'vendor-status-inactive'}>
          {row.status}
        </span>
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
    <div className="vendors-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Vendors</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Supply Chain</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Vendors</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Upload size={16} /> Import <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-secondary">
            <Download size={16} /> Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            <Plus size={16} /> Add Vendor
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="Total Vendors"
          value="128"
          subtext={<span style={{ color: '#64748b' }}>All registered vendors</span>}
          icon={<User size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Active Vendors"
          value="98"
          subtext={<span style={{ color: '#64748b' }}>76.6% of total vendors</span>}
          icon={<ShieldCheck size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="New Vendors (This Month)"
          value="6"
          subtext={
            <span className="trend-up">
              <ArrowUp size={14} /> 20% <span style={{ color: '#64748b', fontWeight: 'normal' }}>from last month</span>
            </span>
          }
          icon={<UserPlus size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="Total Spending (YTD)"
          value="$2,48,750.00"
          subtext={<span style={{ color: '#64748b' }}>Year to date</span>}
          icon={<Wallet size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
        <MetricCard
          title="On Time Delivery"
          value="92.4%"
          subtext={<span style={{ color: '#64748b' }}>Average performance</span>}
          icon={<FileCheck size={24} />}
          iconBgColor="#f0fdf4"
          iconColor="#22c55e"
        />
      </div>

      <div className="vendors-content">
        <div className="vendors-main">
          <div className="filters-section" style={{ gridTemplateColumns: '1fr auto auto auto auto auto' }}>
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search by vendor name, code, contact..." />
            </div>
            
            <div className="filter-group">
              <label className="filter-label">Category</label>
              <select className="filter-select">
                <option>All Categories</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Status</label>
              <select className="filter-select">
                <option>All Status</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Country</label>
              <select className="filter-select">
                <option>All Countries</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Rating</label>
              <select className="filter-select">
                <option>All Ratings</option>
              </select>
            </div>

            <button className="btn-filter">
              <Filter size={16} /> Filters
            </button>
          </div>

          <div className="table-section">
            <Table 
              columns={columns} 
              data={vendorData} 
              totalEntries={128} 
            />
          </div>
        </div>

        <div className="vendors-sidebar">
          <div className="chart-card">
            <h3 className="chart-title">Spending by Category (YTD)</h3>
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
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#1e293b' }}>
                    $2,48,750
                  </div>
                </div>
              </div>
              
              <div className="donut-legend" style={{ marginTop: 0, flex: 1, gap: '10px' }}>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
                    Raw Materials
                  </div>
                  <div className="legend-value">$85,450 (34.3%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#f97316' }}></div>
                    Electronics
                  </div>
                  <div className="legend-value">$62,300 (25.1%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></div>
                    Machinery
                  </div>
                  <div className="legend-value">$48,600 (19.5%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#a855f7' }}></div>
                    Industrial Supplies
                  </div>
                  <div className="legend-value">$28,750 (11.6%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#eab308' }}></div>
                    Office Supplies
                  </div>
                  <div className="legend-value">$15,650 (6.3%)</div>
                </div>
                <div className="legend-item" style={{ fontSize: '11px' }}>
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#0ea5e9' }}></div>
                    Utilities
                  </div>
                  <div className="legend-value">$8,000 (3.2%)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title" style={{ marginBottom: '8px' }}>Top Vendors (By Spending)</h3>
            <div className="vendors-top-list">
              <div className="vendors-top-item">
                <span className="vendors-top-rank">1</span>
                <span className="vendors-top-name">Global Supplies Inc.</span>
                <span className="vendors-top-amount">$85,450.00</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">2</span>
                <span className="vendors-top-name">Tech Solutions Ltd.</span>
                <span className="vendors-top-amount">$62,300.00</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">3</span>
                <span className="vendors-top-name">ABC Manufacturing</span>
                <span className="vendors-top-amount">$48,600.00</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">4</span>
                <span className="vendors-top-name">Industrial Parts Co.</span>
                <span className="vendors-top-amount">$28,750.00</span>
              </div>
              <div className="vendors-top-item">
                <span className="vendors-top-rank">5</span>
                <span className="vendors-top-name">Office World</span>
                <span className="vendors-top-amount">$15,650.00</span>
              </div>
            </div>
            
            <a href="#" className="view-report-link" style={{ marginTop: '24px' }}>
              View All Vendors <ArrowRight size={16} style={{ marginLeft: '4px' }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vendors;
