import React, { useState } from 'react';
import { 
  Calendar,
  ChevronDown
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import './Reports.css';

const plData = [
  { date: 'May 1', revenue: 60000, expenses: 40000, profit: 20000 },
  { date: 'May 5', revenue: 70000, expenses: 45000, profit: 25000 },
  { date: 'May 9', revenue: 65000, expenses: 42000, profit: 23000 },
  { date: 'May 13', revenue: 80000, expenses: 50000, profit: 30000 },
  { date: 'May 15', revenue: 90000, expenses: 55000, profit: 35000 },
];

const cashFlowData = [
  { date: 'May 1', inflows: 40000, outflows: 25000, net: 15000 },
  { date: 'May 5', inflows: 50000, outflows: 30000, net: 20000 },
  { date: 'May 9', inflows: 45000, outflows: 28000, net: 17000 },
  { date: 'May 13', inflows: 60000, outflows: 35000, net: 25000 },
  { date: 'May 15', inflows: 70000, outflows: 40000, net: 30000 },
];

const agingData = [
  { name: '0-30 Days', value: 98500, color: '#10b981' },
  { name: '31-60 Days', value: 45600, color: '#f59e0b' },
  { name: '61-90 Days', value: 26300, color: '#f97316' },
  { name: '90+ Days', value: 16350, color: '#ef4444' },
];

const expenseData = [
  { name: 'Payroll Expenses', value: 62500, color: '#3b82f6' },
  { name: 'Office Expenses', value: 28450, color: '#10b981' },
  { name: 'Marketing Expenses', value: 21300, color: '#f97316' },
  { name: 'Other Expenses', value: 30310, color: '#a855f7' },
];

const Reports: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Financial Reports');
  const tabs = ['Financial Reports', 'Sales Reports', 'Purchase Reports', 'Accounting Reports', 'Inventory Reports', 'Custom Reports'];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span> &gt; <span>Finance</span> &gt; <span>Reports</span>
          </div>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline">
            <Calendar size={16} /> May 1, 2024 - May 15, 2024
          </button>
          <button className="btn btn-outline">
            Export <ChevronDown size={16} />
          </button>
        </div>
      </div>

      <div className="reports-tabs">
        {tabs.map(tab => (
          <button 
            key={tab} 
            className={`report-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="reports-row-1">
        {/* Profit & Loss Summary */}
        <div className="chart-card">
          <div className="chart-flex-row">
            <div className="chart-info-side">
              <h3>Profit & Loss Summary</h3>
              <h2>$1,03,120.00</h2>
              <span className="trend positive">↑ 18.7% from Apr 1 - Apr 15, 2024</span>
              
              <div className="chart-legend-vertical">
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></span>
                  <span>Revenue</span>
                  <span className="legend-val">$2,45,680.00</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#f97316' }}></span>
                  <span>Expenses</span>
                  <span className="legend-val">$1,42,560.00</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#10b981' }}></span>
                  <span>Net Profit</span>
                  <span className="legend-val">$1,03,120.00</span>
                </div>
              </div>
            </div>
            <div className="chart-graphic-side">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={plData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fontSize: 10}} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="expenses" stroke="#f97316" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Cash Flow */}
        <div className="chart-card">
          <div className="chart-flex-row">
            <div className="chart-info-side">
              <h3>Cash Flow</h3>
              <h2>$78,350.00</h2>
              <span className="trend positive">↑ 12.4% from Apr 1 - Apr 15, 2024</span>
              
              <div className="chart-legend-vertical">
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#10b981' }}></span>
                  <span>Cash Inflows</span>
                  <span className="legend-val">$1,85,450.00</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#ef4444' }}></span>
                  <span>Cash Outflows</span>
                  <span className="legend-val">$1,07,100.00</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></span>
                  <span>Net Cash Flow</span>
                  <span className="legend-val">$78,350.00</span>
                </div>
              </div>
            </div>
            <div className="chart-graphic-side">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fontSize: 10}} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip />
                  <Bar dataKey="inflows" fill="#10b981" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="outflows" fill="#ef4444" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="net" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Receivables Aging */}
        <div className="chart-card">
          <h3>Receivables Aging</h3>
          <div className="donut-flex-row">
            <div className="donut-graphic">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={agingData}
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {agingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="donut-center-text">
                <span>Total</span>
                <strong>$1,86,750</strong>
              </div>
            </div>
            <div className="chart-legend-vertical" style={{ flex: 1, marginTop: 0 }}>
              {agingData.map((entry, index) => (
                <div className="legend-item" key={index}>
                  <span className="legend-dot" style={{ backgroundColor: entry.color }}></span>
                  <span>{entry.name}</span>
                  <div style={{marginLeft: 'auto', textAlign: 'right'}}>
                    <span className="legend-val" style={{display: 'block'}}>${entry.value.toLocaleString('en-IN')}.00</span>
                    <span className="legend-percent" style={{marginLeft: 0, fontSize: '11px'}}>({((entry.value/186750)*100).toFixed(1)}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <a href="#" className="card-footer-link">View full report →</a>
        </div>
      </div>

      <div className="reports-row-2">
        {/* Income Statement */}
        <div className="chart-card">
          <h3>Income Statement</h3>
          <table className="simple-table">
            <thead>
              <tr>
                <th>Particulars</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Total Revenue</td>
                <td className="text-right">$2,45,680.00</td>
              </tr>
              <tr>
                <td>Cost of Goods Sold</td>
                <td className="text-right">$87,540.00</td>
              </tr>
              <tr>
                <td>Gross Profit</td>
                <td className="text-right">$1,58,140.00</td>
              </tr>
              <tr>
                <td>Operating Expenses</td>
                <td className="text-right">$55,020.00</td>
              </tr>
              <tr>
                <td>Other Income</td>
                <td className="text-right">$1,000.00</td>
              </tr>
              <tr>
                <td><strong>Net Profit</strong></td>
                <td className="text-right text-green">$1,03,120.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Expense Breakdown */}
        <div className="chart-card">
          <h3>Expense Breakdown</h3>
          <div className="donut-flex-row">
            <div className="donut-graphic">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseData}
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="donut-center-text">
                <span>Total</span>
                <strong>$1,42,560</strong>
              </div>
            </div>
            <div className="chart-legend-vertical" style={{ flex: 1, marginTop: 0 }}>
              {expenseData.map((entry, index) => (
                <div className="legend-item" key={index}>
                  <span className="legend-dot" style={{ backgroundColor: entry.color }}></span>
                  <span style={{fontSize: '12px'}}>{entry.name}</span>
                  <div style={{marginLeft: 'auto', textAlign: 'right'}}>
                    <span className="legend-val" style={{display: 'block', fontSize: '12px'}}>${entry.value.toLocaleString('en-IN')}.00</span>
                    <span className="legend-percent" style={{marginLeft: 0, fontSize: '11px'}}>({((entry.value/142560)*100).toFixed(1)}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <a href="#" className="card-footer-link">View full report →</a>
        </div>

        {/* Top Customers by Sales */}
        <div className="chart-card">
          <h3>Top Customers by Sales</h3>
          <table className="simple-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th className="text-right">Sales Amount</th>
                <th className="text-right">% of Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Acme Corporation</td>
                <td className="text-right">$45,600.00</td>
                <td className="text-right">18.6%</td>
              </tr>
              <tr>
                <td>Globex Inc.</td>
                <td className="text-right">$34,750.00</td>
                <td className="text-right">14.2%</td>
              </tr>
              <tr>
                <td>Soylent Corp</td>
                <td className="text-right">$28,300.00</td>
                <td className="text-right">11.5%</td>
              </tr>
              <tr>
                <td>Initech</td>
                <td className="text-right">$22,500.00</td>
                <td className="text-right">9.2%</td>
              </tr>
              <tr>
                <td>Umbrella Corp</td>
                <td className="text-right">$18,700.00</td>
                <td className="text-right">7.6%</td>
              </tr>
            </tbody>
          </table>
          <a href="#" className="card-footer-link">View all customers →</a>
        </div>

        {/* Bank Account Summary */}
        <div className="chart-card">
          <h3>Bank Account Summary</h3>
          <table className="simple-table">
            <thead>
              <tr>
                <th>Account</th>
                <th className="text-right">Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Primary Checking</td>
                <td className="text-right">$1,25,430.00</td>
              </tr>
              <tr>
                <td>Operating Account</td>
                <td className="text-right">$78,350.00</td>
              </tr>
              <tr>
                <td>Savings Account</td>
                <td className="text-right">$50,000.00</td>
              </tr>
              <tr>
                <td>Petty Cash</td>
                <td className="text-right">$2,570.00</td>
              </tr>
            </tbody>
          </table>
          <a href="#" className="card-footer-link">View all accounts →</a>
        </div>
      </div>
    </div>
  );
};

export default Reports;
