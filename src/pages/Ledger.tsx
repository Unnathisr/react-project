import React from 'react';
import { 
  Download, 
  Printer, 
  Plus, 
  Wallet, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Scale,
  MoreVertical
} from 'lucide-react';
import MetricCard from '../components/ui/MetricCard';
import Badge from '../components/ui/Badge';
import Table from '../components/ui/Table';
import './Ledger.css';

const Ledger: React.FC = () => {
  const tableData = [
    { id: 1, date: 'May 15, 2024', code: '1001', name: 'Cash in Hand', desc: 'Cash received from Customer - INV-1001', debit: '$5,250.00', credit: '-', balance: '$15,750.00', status: 'Active' },
    { id: 2, date: 'May 15, 2024', code: '2002', name: 'Accounts Receivable', desc: 'Invoice generated - INV-1001', debit: '$5,250.00', credit: '-', balance: '$45,300.00', status: 'Active' },
    { id: 3, date: 'May 14, 2024', code: '3001', name: 'Sales Revenue', desc: 'Sales for the day', debit: '-', credit: '$8,750.00', balance: '$75,600.00', status: 'Active' },
    { id: 4, date: 'May 14, 2024', code: '5001', name: 'Office Supplies Expense', desc: 'Purchased office supplies', debit: '$2,350.00', credit: '-', balance: '$5,850.00', status: 'Active' },
    { id: 5, date: 'May 13, 2024', code: '1001', name: 'Cash in Hand', desc: 'Payment to vendor - BILL-2002', debit: '-', credit: '$2,350.00', balance: '$15,750.00', status: 'Active' },
  ];

  const columns = [
    { key: 'id', label: '#' },
    { key: 'date', label: 'Date' },
    { key: 'code', label: 'Account Code' },
    { key: 'name', label: 'Account Name' },
    { key: 'desc', label: 'Description' },
    { key: 'debit', label: 'Debit' },
    { key: 'credit', label: 'Credit' },
    { key: 'balance', label: 'Balance' },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => (
        <Badge variant={row.status === 'Active' ? 'success' : 'default'}>{row.status}</Badge>
      )
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: () => <button className="action-btn"><MoreVertical size={16} /></button>
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Ledger</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span> &gt; <span>Finance</span> &gt; <span>Ledger</span>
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
            <Plus size={16} /> New Ledger Entry
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard 
          title="Total Accounts"
          value="245"
          subtext="Active ledger accounts"
          icon={<Wallet size={24} />}
          iconBgColor="#e8f0fe"
          iconColor="#1f6ce6"
        />
        <MetricCard 
          title="Total Balance"
          value="$2,45,680.00"
          subtext="As of May 15, 2024"
          icon={<DollarSign size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#9333ea"
        />
        <MetricCard 
          title="Total Debits"
          value="$1,75,420.00"
          subtext="This month"
          icon={<ArrowUpRight size={24} />}
          iconBgColor="#def7ec"
          iconColor="#10b981"
        />
        <MetricCard 
          title="Total Credits"
          value="$1,70,260.00"
          subtext="This month"
          icon={<ArrowDownRight size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
        <MetricCard 
          title="Net Balance"
          value="$5,160.00"
          subtext="Difference"
          icon={<Scale size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#9333ea"
        />
      </div>

      <div className="filters-bar">
        <div className="filter-group flex-1">
          <input type="text" placeholder="Search accounts or description..." className="filter-input w-full" />
        </div>
        <div className="filter-group">
          <label>Account Type</label>
          <select className="filter-select">
            <option>All Types</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Date Range</label>
          <select className="filter-select">
            <option>May 1, 2024 - May 15, 2024</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Status</label>
          <select className="filter-select">
            <option>All</option>
          </select>
        </div>
        <div className="filter-group align-bottom">
          <button className="btn btn-outline">Filters</button>
        </div>
      </div>

      <Table columns={columns} data={tableData} totalEntries={245} />
    </div>
  );
};

export default Ledger;
