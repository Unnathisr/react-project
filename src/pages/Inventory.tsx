import React from 'react';
import { 
  Package, 
  ShieldCheck, 
  AlertTriangle, 
  PackageX, 
  Truck,
  Warehouse,
  Search,
  ChevronDown,
  Plus,
  Eye,
  Pencil,
  MoreVertical,
  Filter,
  ArrowRight,
  ImageIcon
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
import './Inventory.css';
import './Employees.css'; // Reusing some base layout classes like page-header

const inventoryData = [
  {
    itemCode: 'ITM-1001',
    itemName: 'Laptop Dell Inspiron 15',
    category: 'Electronics',
    warehouse: 'Main Warehouse',
    unit: 'PCS',
    onHand: 120,
    reserved: 10,
    available: 110,
    reorderLevel: 20,
    status: 'In Stock'
  },
  {
    itemCode: 'ITM-1002',
    itemName: 'Wireless Mouse',
    category: 'Accessories',
    warehouse: 'Main Warehouse',
    unit: 'PCS',
    onHand: 250,
    reserved: 15,
    available: 235,
    reorderLevel: 30,
    status: 'In Stock'
  },
  {
    itemCode: 'ITM-1003',
    itemName: 'Office Chair',
    category: 'Furniture',
    warehouse: 'Warehouse 2',
    unit: 'PCS',
    onHand: 85,
    reserved: 5,
    available: 80,
    reorderLevel: 15,
    status: 'In Stock'
  },
  {
    itemCode: 'ITM-1004',
    itemName: 'A4 Paper Ream',
    category: 'Stationery',
    warehouse: 'Warehouse 3',
    unit: 'BOX',
    onHand: 60,
    reserved: 10,
    available: 50,
    reorderLevel: 20,
    status: 'Low Stock'
  },
  {
    itemCode: 'ITM-1005',
    itemName: 'Printer HP LaserJet',
    category: 'Electronics',
    warehouse: 'Main Warehouse',
    unit: 'PCS',
    onHand: 18,
    reserved: 2,
    available: 16,
    reorderLevel: 10,
    status: 'Low Stock'
  },
  {
    itemCode: 'ITM-1006',
    itemName: 'Toner Cartridge',
    category: 'Consumables',
    warehouse: 'Warehouse 2',
    unit: 'PCS',
    onHand: 0,
    reserved: 0,
    available: 0,
    reorderLevel: 5,
    status: 'Out of Stock'
  },
];

const donutData = [
  { name: 'Electronics', value: 1245600, color: '#10b981' },
  { name: 'Accessories', value: 456300, color: '#3b82f6' },
  { name: 'Furniture', value: 312450, color: '#f59e0b' },
  { name: 'Stationery', value: 245700, color: '#a855f7' },
  { name: 'Consumables', value: 196650, color: '#ef4444' },
];

const Inventory: React.FC = () => {
  const columns = [
    { 
      key: 'itemCode', 
      label: 'Item Code',
      render: (row: any) => (
        <div className="item-code-cell">
          <div className="item-thumbnail">
            <ImageIcon size={16} />
          </div>
          <span className="item-code-text">{row.itemCode}</span>
        </div>
      )
    },
    { key: 'itemName', label: 'Item Name' },
    { key: 'category', label: 'Category' },
    { key: 'warehouse', label: 'Warehouse' },
    { key: 'unit', label: 'Unit' },
    { key: 'onHand', label: 'On Hand', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.onHand}</div> },
    { key: 'reserved', label: 'Reserved', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.reserved}</div> },
    { key: 'available', label: 'Available', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.available}</div> },
    { key: 'reorderLevel', label: 'Reorder Level', render: (row: any) => <div style={{ textAlign: 'center' }}>{row.reorderLevel}</div> },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => {
        let variant: 'success' | 'warning' | 'danger' | 'info' | 'default' = 'default';
        if (row.status === 'In Stock') variant = 'success';
        if (row.status === 'Low Stock') variant = 'warning';
        if (row.status === 'Out of Stock') variant = 'danger';
        return <div style={{ display: 'flex', justifyContent: 'center' }}><Badge variant={variant}>{row.status}</Badge></div>;
      }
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
            <Pencil size={16} />
          </button>
          <button className="action-btn">
            <MoreVertical size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="inventory-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Inventory</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Supply Chain</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Inventory</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-primary">
            <Plus size={16} /> Add Item
          </button>
        </div>
      </div>

      <div className="inventory-metrics-grid">
        <MetricCard
          title="Total Items"
          value="1,248"
          subtext={<span style={{ color: '#64748b' }}>All items in stock</span>}
          icon={<Package size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="Total Stock Value"
          value="$2,456,780.00"
          subtext={<span style={{ color: '#64748b' }}>Total inventory value</span>}
          icon={<ShieldCheck size={24} />}
          iconBgColor="#f0fdf4"
          iconColor="#22c55e"
        />
        <MetricCard
          title="Low Stock Items"
          value="78"
          subtext={<span style={{ color: '#64748b' }}>Requires attention</span>}
          icon={<AlertTriangle size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
        <MetricCard
          title="Out of Stock Items"
          value="23"
          subtext={<span style={{ color: '#64748b' }}>Out of stock</span>}
          icon={<PackageX size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
        <MetricCard
          title="Stock in Transit"
          value="45"
          subtext={<span style={{ color: '#64748b' }}>In transit</span>}
          icon={<Truck size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Warehouses"
          value="8"
          subtext={<span style={{ color: '#64748b' }}>Total warehouses</span>}
          icon={<Warehouse size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
      </div>

      <div className="inventory-content">
        <div className="inventory-main">
          <div className="filters-section" style={{ gridTemplateColumns: '1fr auto auto auto auto' }}>
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search by item name, SKU, barcode..." />
            </div>
            
            <div className="filter-group">
              <label className="filter-label">Category</label>
              <select className="filter-select">
                <option>All Categories</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Warehouse</label>
              <select className="filter-select">
                <option>All Warehouses</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Stock Status</label>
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
              data={inventoryData} 
              totalEntries={1248} 
            />
          </div>
        </div>

        <div className="inventory-sidebar">
          <div className="chart-card">
            <h3 className="chart-title">Stock Value by Category</h3>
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
                    $2.46M
                  </div>
                </div>
              </div>
              
              <div className="donut-legend" style={{ marginTop: 0, flex: 1 }}>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
                    Electronics
                  </div>
                  <div className="legend-value">$1,245,600 (50.7%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></div>
                    Accessories
                  </div>
                  <div className="legend-value">$456,300 (18.6%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></div>
                    Furniture
                  </div>
                  <div className="legend-value">$312,450 (12.7%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#a855f7' }}></div>
                    Stationery
                  </div>
                  <div className="legend-value">$245,700 (10.0%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-label">
                    <div className="legend-dot" style={{ backgroundColor: '#ef4444' }}></div>
                    Consumables
                  </div>
                  <div className="legend-value">$196,650 (8.0%)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title" style={{ marginBottom: '8px' }}>Stock Status Overview</h3>
            <div className="inventory-progress-list">
              <div className="inventory-progress-item">
                <div className="inventory-progress-header">
                  <span className="inventory-progress-label">In Stock</span>
                  <span className="inventory-progress-value">1,102 <span>(88.3%)</span></span>
                </div>
                <div className="inventory-progress-track">
                  <div className="inventory-progress-fill" style={{ width: '88.3%', backgroundColor: '#10b981' }}></div>
                </div>
              </div>
              <div className="inventory-progress-item">
                <div className="inventory-progress-header">
                  <span className="inventory-progress-label">Low Stock</span>
                  <span className="inventory-progress-value">78 <span>(6.3%)</span></span>
                </div>
                <div className="inventory-progress-track">
                  <div className="inventory-progress-fill" style={{ width: '6.3%', backgroundColor: '#f59e0b' }}></div>
                </div>
              </div>
              <div className="inventory-progress-item">
                <div className="inventory-progress-header">
                  <span className="inventory-progress-label">Out of Stock</span>
                  <span className="inventory-progress-value">23 <span>(1.8%)</span></span>
                </div>
                <div className="inventory-progress-track">
                  <div className="inventory-progress-fill" style={{ width: '1.8%', backgroundColor: '#ef4444' }}></div>
                </div>
              </div>
              <div className="inventory-progress-item">
                <div className="inventory-progress-header">
                  <span className="inventory-progress-label">In Transit</span>
                  <span className="inventory-progress-value">45 <span>(3.6%)</span></span>
                </div>
                <div className="inventory-progress-track">
                  <div className="inventory-progress-fill" style={{ width: '3.6%', backgroundColor: '#3b82f6' }}></div>
                </div>
              </div>
            </div>
            
            <a href="#" className="view-report-link" style={{ marginTop: '24px' }}>
              View All Items <ArrowRight size={16} style={{ marginLeft: '4px' }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
