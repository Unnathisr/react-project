import React, { useState } from 'react';
import { 
  Download, 
  Printer, 
  Plus, 
  Folder, 
  AlertTriangle, 
  Calendar, 
  CheckCircle, 
  Users,
  MoreVertical,
  Eye
} from 'lucide-react';
import MetricCard from '../components/ui/MetricCard';
import Badge from '../components/ui/Badge';
import Table from '../components/ui/Table';
import PayablesSummary from '../components/ui/PayablesSummary';
import './Payables.css';

const Payables: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Pending');

  const tableData = [
    { no: 'BILL-2002', vendor: 'Global Supplies Inc.', date: 'May 15, 2024', due: 'May 30, 2024', category: 'Office Supplies', amount: '$2,350.00', paid: '$0.00', dueAmt: '$2,350.00', status: 'Pending' },
    { no: 'BILL-2005', vendor: 'Tech Solutions Ltd.', date: 'May 14, 2024', due: 'May 28, 2024', category: 'IT Services', amount: '$15,600.00', paid: '$5,000.00', dueAmt: '$10,600.00', status: 'Partial' },
    { no: 'BILL-2003', vendor: 'ABC Manufacturing', date: 'May 12, 2024', due: 'May 27, 2024', category: 'Raw Materials', amount: '$22,450.00', paid: '$0.00', dueAmt: '$22,450.00', status: 'Overdue' },
    { no: 'BILL-2006', vendor: 'Office World', date: 'May 10, 2024', due: 'May 16, 2024', category: 'Office Supplies', amount: '$5,800.00', paid: '$2,900.00', dueAmt: '$2,900.00', status: 'Partial' },
    { no: 'BILL-2007', vendor: 'Energy Provider Co.', date: 'May 08, 2024', due: 'May 23, 2024', category: 'Utilities', amount: '$8,750.00', paid: '$0.00', dueAmt: '$8,750.00', status: 'Overdue' },
  ];

  const columns = [
    { key: 'no', label: 'Bill No.' },
    { key: 'vendor', label: 'Vendor Name' },
    { key: 'date', label: 'Bill Date' },
    { key: 'due', label: 'Due Date' },
    { key: 'category', label: 'Category' },
    { key: 'amount', label: 'Amount' },
    { key: 'paid', label: 'Paid' },
    { key: 'dueAmt', label: 'Due Amount' },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => {
        let variant: any = 'default';
        if (row.status === 'Pending') variant = 'warning';
        if (row.status === 'Overdue') variant = 'danger';
        if (row.status === 'Partial') variant = 'info';
        if (row.status === 'Paid') variant = 'success';
        
        return <Badge variant={variant}>{row.status}</Badge>;
      }
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: () => (
        <div className="action-buttons">
          <button className="action-btn"><Eye size={16} /></button>
          <button className="action-btn"><MoreVertical size={16} /></button>
        </div>
      )
    },
  ];

  const tabs = ['All Bills', 'Pending', 'Overdue', 'Paid', 'Cancelled'];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payables</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span> &gt; <span>Finance</span> &gt; <span>Payables</span>
          </div>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline">
            <Download size={16} /> Export <span className="caret">▼</span>
          </button>
          <button className="btn btn-outline">
            <Printer size={16} /> Print
          </button>
          <button className="btn btn-primary">
            <Plus size={16} /> New Bill
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard 
          title="Total Payables"
          value="$1,42,560.00"
          subtext="All pending bills"
          icon={<Folder size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#9333ea"
        />
        <MetricCard 
          title="Overdue Amount"
          value="$32,450.00"
          subtext="Total overdue"
          icon={<AlertTriangle size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
        <MetricCard 
          title="Due This Month"
          value="$45,230.00"
          subtext="May 2024"
          icon={<Calendar size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
        <MetricCard 
          title="Paid This Month"
          value="$65,780.00"
          subtext="May 2024"
          icon={<CheckCircle size={24} />}
          iconBgColor="#def7ec"
          iconColor="#10b981"
        />
        <MetricCard 
          title="Total Vendors"
          value="128"
          subtext="Active vendors"
          icon={<Users size={24} />}
          iconBgColor="#e8f0fe"
          iconColor="#1f6ce6"
        />
      </div>

      <div className="payables-content">
        <div className="payables-main">
          <div className="filters-bar">
            <div className="filter-group flex-1">
              <input type="text" placeholder="Search by bill no., vendor or description..." className="filter-input w-full" />
            </div>
            <div className="filter-group">
              <label>Vendor</label>
              <select className="filter-select">
                <option>All Vendors</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Status</label>
              <select className="filter-select">
                <option>All</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Due Date</label>
              <select className="filter-select">
                <option>May 1, 2024 - May 15, 2024</option>
              </select>
            </div>
          </div>

          <div className="tabs-container">
            {tabs.map(tab => (
              <button 
                key={tab} 
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <Table columns={columns} data={tableData} totalEntries={42} />
        </div>

        <div className="payables-side">
          <PayablesSummary />
        </div>
      </div>
    </div>
  );
};

export default Payables;
