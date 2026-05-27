import React from 'react';
import { 
  Download, 
  Printer, 
  Plus, 
  Receipt,
  Clock, 
  FilePlus, 
  CheckCircle, 
  Users,
  MoreVertical,
  Filter
} from 'lucide-react';
import MetricCard from '../components/ui/MetricCard';
import Badge from '../components/ui/Badge';
import Table from '../components/ui/Table';
import './Receivables.css';

const Receivables: React.FC = () => {
  const tableData = [
    { no: 'INV-1001', customer: 'Acme Corporation', date: 'May 15, 2024', due: 'May 30, 2024', amount: '$12,500.00', paid: '$0.00', balance: '$12,500.00', status: 'Overdue', daysOverdue: '15' },
    { no: 'INV-1002', customer: 'Globex Inc.', date: 'May 14, 2024', due: 'May 29, 2024', amount: '$8,750.00', paid: '$3,750.00', balance: '$5,000.00', status: 'Partial', daysOverdue: '14' },
    { no: 'INV-1003', customer: 'Soylent Corp', date: 'May 13, 2024', due: 'May 28, 2024', amount: '$15,600.00', paid: '$15,600.00', balance: '$0.00', status: 'Paid', daysOverdue: '-' },
    { no: 'INV-1004', customer: 'Initech', date: 'May 12, 2024', due: 'May 27, 2024', amount: '$6,300.00', paid: '$0.00', balance: '$6,300.00', status: 'Overdue', daysOverdue: '12' },
    { no: 'INV-1005', customer: 'Umbrella Corp', date: 'May 10, 2024', due: 'May 25, 2024', amount: '$9,800.00', paid: '$2,800.00', balance: '$7,000.00', status: 'Partial', daysOverdue: '10' },
    { no: 'INV-1006', customer: 'Stark Industries', date: 'May 09, 2024', due: 'May 24, 2024', amount: '$18,250.00', paid: '$18,250.00', balance: '$0.00', status: 'Paid', daysOverdue: '-' },
  ];

  const columns = [
    { key: 'no', label: 'Invoice No.' },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Invoice Date' },
    { key: 'due', label: 'Due Date' },
    { key: 'amount', label: 'Amount' },
    { key: 'paid', label: 'Paid Amount' },
    { key: 'balance', label: 'Balance' },
    { 
      key: 'status', 
      label: 'Status',
      render: (row: any) => {
        let variant: any = 'default';
        if (row.status === 'Overdue') variant = 'danger';
        if (row.status === 'Partial') variant = 'info';
        if (row.status === 'Paid') variant = 'success';
        
        return <Badge variant={variant}>{row.status}</Badge>;
      }
    },
    { key: 'daysOverdue', label: 'Days Overdue' },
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
          <h1 className="page-title">Receivables</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span> &gt; <span>Finance</span> &gt; <span>Receivables</span>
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
            <Plus size={16} /> New Invoice
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard 
          title="Total Receivables"
          value="$1,86,750.00"
          subtext="All outstanding invoices"
          icon={<Receipt size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#9333ea"
        />
        <MetricCard 
          title="Overdue Amount"
          value="$42,650.00"
          subtext="22.8% of total receivables"
          icon={<Clock size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
        <MetricCard 
          title="This Month Invoices"
          value="$56,300.00"
          subtext="May 2024"
          icon={<FilePlus size={24} />}
          iconBgColor="#def7ec"
          iconColor="#10b981"
        />
        <MetricCard 
          title="Paid This Month"
          value="$73,950.00"
          subtext="May 2024"
          icon={<CheckCircle size={24} />}
          iconBgColor="#e8f0fe"
          iconColor="#1f6ce6"
        />
        <MetricCard 
          title="Total Customers"
          value="128"
          subtext="Active customers"
          icon={<Users size={24} />}
          iconBgColor="#fae8ff"
          iconColor="#c026d3"
        />
      </div>

      <div className="filters-bar">
        <div className="filter-group flex-1">
          <input type="text" placeholder="Search by invoice no., customer or description..." className="filter-input w-full" />
        </div>
        <div className="filter-group">
          <label>Customer</label>
          <select className="filter-select">
            <option>All Customers</option>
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
            <option>All</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Date Range</label>
          <select className="filter-select">
            <option>May 1, 2024 - May 15, 2024</option>
          </select>
        </div>
        <div className="filter-group align-bottom">
          <button className="btn btn-outline"><Filter size={16} /> Filters</button>
        </div>
      </div>

      <Table columns={columns} data={tableData} totalEntries={128} />
    </div>
  );
};

export default Receivables;
