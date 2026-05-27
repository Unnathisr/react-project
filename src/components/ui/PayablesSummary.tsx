import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import './PayablesSummary.css';
import { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';

const data = [
  { name: 'Not Due', value: 64880, color: '#10b981' },
  { name: 'Due This Month', value: 45230, color: '#f59e0b' },
  { name: 'Overdue', value: 32450, color: '#ef4444' },
];

const topVendors = [
  { id: 1, name: 'Global Supplies Inc.', amount: '$25,350.00' },
  { id: 2, name: 'ABC Manufacturing', amount: '$22,450.00' },
  { id: 3, name: 'Tech Solutions Ltd.', amount: '$18,600.00' },
  { id: 4, name: 'Office World', amount: '$12,300.00' },
  { id: 5, name: 'Energy Provider Co.', amount: '$8,750.00' },
];

const PayablesSummary: React.FC = () => {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="payables-summary">
      <div className="summary-section">
        <h3 className="summary-title">Payables Summary</h3>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: any) => [`$${value.toLocaleString()}`, "Amount"]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="chart-center-label">
            <div className="chart-center-text">Total</div>
            <div className="chart-center-value">${total.toLocaleString()}</div>
          </div>
        </div>

        <div className="legend-container">
          {data.map((item) => (
            <div key={item.name} className="legend-item">
              <div className="legend-left">
                <div className="legend-color" style={{ backgroundColor: item.color }}></div>
                <span className="legend-name">{item.name}</span>
              </div>
              <div className="legend-right">
                <span className="legend-value">${item.value.toLocaleString()}</span>
                <span className="legend-percent">
                  ({((item.value / total) * 100).toFixed(1)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="summary-section">
        <h3 className="summary-title">Top Vendors</h3>
        <div className="top-vendors-list">
          {topVendors.map((vendor, index) => (
            <div key={vendor.id} className="vendor-item">
              <span className="vendor-index">{index + 1}</span>
              <span className="vendor-name">{vendor.name}</span>
              <span className="vendor-amount">{vendor.amount}</span>
            </div>
          ))}
        </div>
        <button className="view-all-btn">View All Vendors</button>
      </div>
    </div>
  );
};

export default PayablesSummary;
