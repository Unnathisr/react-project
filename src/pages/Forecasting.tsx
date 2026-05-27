import React, { useState } from 'react';
import { 
  Target, 
  LineChart, 
  ShieldCheck, 
  PackageMinus, 
  PackagePlus,
  AlertTriangle,
  ChevronDown,
  Upload,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  Info,
  CheckCircle2
} from 'lucide-react';
import { 
  LineChart as RechartsLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  LabelList
} from 'recharts';
import MetricCard from '../components/ui/MetricCard';
import Badge from '../components/ui/Badge';
import './Forecasting.css';
import './Employees.css'; // Reusing base layout classes

const lineChartData = [
  { name: 'May', actual: 600, forecast: null, upper: null, lower: null },
  { name: 'Jun', actual: 800, forecast: null, upper: null, lower: null },
  { name: 'Jul', actual: 850, forecast: null, upper: null, lower: null },
  { name: 'Aug', actual: 1200, forecast: null, upper: null, lower: null },
  { name: 'Sep', actual: 1400, forecast: null, upper: null, lower: null },
  { name: 'Oct', actual: 700, forecast: 700, upper: 1100, lower: 500 },
  { name: 'Nov', actual: null, forecast: 800, upper: 1200, lower: 500 },
  { name: 'Dec', actual: null, forecast: 950, upper: 1350, lower: 550 },
  { name: 'Jan', actual: null, forecast: 1100, upper: 1600, lower: 600 },
  { name: 'Feb', actual: null, forecast: 1050, upper: 1650, lower: 650 },
  { name: 'Mar', actual: null, forecast: 900, upper: 1550, lower: 550 },
  { name: 'Apr', actual: null, forecast: 850, upper: 1500, lower: 500 },
];

const barChartData = [
  { name: 'Nov', accuracy: 82 },
  { name: 'Dec', accuracy: 84 },
  { name: 'Jan', accuracy: 87 },
  { name: 'Feb', accuracy: 85 },
  { name: 'Mar', accuracy: 88 },
  { name: 'Apr', accuracy: 90 },
];

const categoryData = [
  { category: 'Raw Materials', demand: '3,250', value: '$1,45,200.00', trend: 'up', risk: 'Low Risk' },
  { category: 'Electronics', demand: '2,450', value: '$1,25,600.00', trend: 'up', risk: 'Low Risk' },
  { category: 'Machinery', demand: '1,800', value: '$1,02,400.00', trend: 'flat', risk: 'Medium Risk' },
  { category: 'Industrial Supplies', demand: '1,200', value: '$80,350.00', trend: 'down', risk: 'High Risk' },
  { category: 'Office Supplies', demand: '1,000', value: '$40,780.00', trend: 'flat', risk: 'Medium Risk' },
  { category: 'Utilities', demand: '750', value: '$30,350.00', trend: 'down', risk: 'Low Risk' },
];

const itemsAtRiskData = [
  { code: 'ITM-1003', name: 'Hydraulic Pump', category: 'Machinery', demand: 320, stock: 180, diff: -140, risk: 'High Risk' },
  { code: 'ITM-1007', name: 'Steel Rod 20mm', category: 'Raw Materials', demand: 560, stock: 320, diff: -240, risk: 'High Risk' },
  { code: 'ITM-1012', name: 'Circuit Board A1', category: 'Electronics', demand: 410, stock: 650, diff: '+240', risk: 'Surplus' },
  { code: 'ITM-1005', name: 'Safety Helmet', category: 'Industrial Supplies', demand: 300, stock: 160, diff: -140, risk: 'High Risk' },
];

const Forecasting: React.FC = () => {
  const [activeTab, setActiveTab] = useState('demand');

  return (
    <div className="forecasting-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Forecasting</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Supply Chain</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>Forecasting</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            All Categories <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-secondary">
            <CalendarDays size={16} /> May 1, 2024 - Apr 30, 2025 <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
          <button className="btn-secondary">
            Export <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </button>
        </div>
      </div>

      <div className="metrics-grid-6">
        <MetricCard
          title="Total Forecast Value"
          value="$5,24,680.00"
          subtext={<span style={{ color: '#64748b' }}>For selected period</span>}
          icon={<Target size={24} />}
          iconBgColor="#f3e8ff"
          iconColor="#a855f7"
        />
        <MetricCard
          title="Projected Demand"
          value="12,450"
          subtext={<span style={{ color: '#64748b' }}>Total units</span>}
          icon={<LineChart size={24} />}
          iconBgColor="#eff6ff"
          iconColor="#3b82f6"
        />
        <MetricCard
          title="Forecast Accuracy"
          value="87.6%"
          subtext={<span style={{ color: '#64748b' }}>Based on last 6 months</span>}
          icon={<ShieldCheck size={24} />}
          iconBgColor="#ecfdf5"
          iconColor="#10b981"
        />
        <MetricCard
          title="Potential Shortfall"
          value="320"
          subtext={<span style={{ color: '#64748b' }}>Units at risk</span>}
          icon={<PackageMinus size={24} />}
          iconBgColor="#fee2e2"
          iconColor="#ef4444"
        />
        <MetricCard
          title="Potential Surplus"
          value="540"
          subtext={<span style={{ color: '#64748b' }}>Units overstock</span>}
          icon={<PackagePlus size={24} />}
          iconBgColor="#f0fdf4"
          iconColor="#22c55e"
        />
        <MetricCard
          title="Avg. Confidence"
          value="89.2%"
          subtext={<span style={{ color: '#64748b' }}>Forecast confidence</span>}
          icon={<AlertTriangle size={24} />}
          iconBgColor="#ffedd5"
          iconColor="#f97316"
        />
      </div>

      <div className="forecasting-tabs">
        <button 
          className={`forecast-tab ${activeTab === 'demand' ? 'active' : ''}`}
          onClick={() => setActiveTab('demand')}
        >
          Demand Forecast
        </button>
        <button 
          className={`forecast-tab ${activeTab === 'inventory' ? 'active' : ''}`}
          onClick={() => setActiveTab('inventory')}
        >
          Inventory Forecast
        </button>
        <button 
          className={`forecast-tab ${activeTab === 'supplier' ? 'active' : ''}`}
          onClick={() => setActiveTab('supplier')}
        >
          Supplier Forecast
        </button>
      </div>

      <div className="forecasting-row-1">
        <div className="forecast-card">
          <div className="forecast-card-header">
            <h3 className="forecast-card-title">Demand Forecast Overview</h3>
            <button className="btn-secondary" style={{ padding: '4px 12px', fontSize: '13px' }}>
              Monthly <ChevronDown size={14} style={{ marginLeft: '4px' }} />
            </button>
          </div>
          
          <div className="custom-legend">
            <div className="legend-item">
              <div className="legend-line solid" style={{ borderColor: '#2563eb' }}></div>
              Actual Demand
            </div>
            <div className="legend-item">
              <div className="legend-line dashed" style={{ borderColor: '#10b981' }}></div>
              Forecasted Demand
            </div>
            <div className="legend-item">
              <div className="legend-line dashed" style={{ borderColor: '#ef4444' }}></div>
              Upper Threshold
            </div>
            <div className="legend-item">
              <div className="legend-line dashed" style={{ borderColor: '#f59e0b' }}></div>
              Lower Threshold
            </div>
          </div>

          <div className="forecast-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsLineChart data={lineChartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(value) => value >= 1000 ? `${value / 1000}K` : value}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}
                />
                <Line type="monotone" dataKey="actual" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} name="Actual Demand" />
                <Line type="monotone" dataKey="forecast" stroke="#10b981" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#10b981' }} name="Forecasted Demand" />
                <Line type="monotone" dataKey="upper" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Upper Threshold" />
                <Line type="monotone" dataKey="lower" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Lower Threshold" />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="forecast-card">
          <div className="forecast-card-header">
            <h3 className="forecast-card-title">Category Forecast Summary</h3>
          </div>
          <table className="forecast-table">
            <thead>
              <tr>
                <th>Category</th>
                <th style={{ textAlign: 'center' }}>Projected Demand</th>
                <th style={{ textAlign: 'right' }}>Forecast Value</th>
                <th style={{ textAlign: 'center' }}>Trend</th>
                <th style={{ textAlign: 'center' }}>Risk Status</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 500 }}>{row.category}</td>
                  <td style={{ textAlign: 'center' }}>{row.demand}</td>
                  <td style={{ textAlign: 'right', fontWeight: 500 }}>{row.value}</td>
                  <td style={{ textAlign: 'center' }}>
                    {row.trend === 'up' && <ArrowUpRight size={16} className="trend-icon-up" style={{ margin: '0 auto' }} />}
                    {row.trend === 'down' && <ArrowDownRight size={16} className="trend-icon-down" style={{ margin: '0 auto' }} />}
                    {row.trend === 'flat' && <ArrowRight size={16} className="trend-icon-flat" style={{ margin: '0 auto' }} />}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={
                      row.risk === 'Low Risk' ? 'risk-status-low' : 
                      row.risk === 'Medium Risk' ? 'risk-status-medium' : 'risk-status-high'
                    }>
                      {row.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="forecast-card">
          <div className="forecast-card-header">
            <h3 className="forecast-card-title">Forecast Insights</h3>
          </div>
          <div className="insights-list">
            <div className="insight-item">
              <AlertTriangle size={18} color="#ef4444" className="insight-icon" />
              <span>Machinery category may face a shortfall of 120 units in Feb 2025.</span>
            </div>
            <div className="insight-item">
              <CheckCircle2 size={18} color="#10b981" className="insight-icon" />
              <span>Raw Materials demand is expected to increase by 12% in Q1 2025.</span>
            </div>
            <div className="insight-item">
              <Info size={18} color="#3b82f6" className="insight-icon" />
              <span>Overall forecast accuracy improved by 4.3% compared to last period.</span>
            </div>
          </div>
          <button className="btn-primary btn-full-width">
            View Detailed Report <ArrowRight size={16} style={{ marginLeft: '6px' }} />
          </button>
        </div>
      </div>

      <div className="forecasting-row-2">
        <div className="forecast-card">
          <div className="forecast-card-header">
            <h3 className="forecast-card-title">Top Items at Risk</h3>
          </div>
          <table className="forecast-table">
            <thead>
              <tr>
                <th>Item Code</th>
                <th>Item Name</th>
                <th>Category</th>
                <th style={{ textAlign: 'center' }}>Projected Demand</th>
                <th style={{ textAlign: 'center' }}>Available Stock</th>
                <th style={{ textAlign: 'center' }}>Potential Shortfall/Surplus</th>
                <th style={{ textAlign: 'center' }}>Risk Level</th>
                <th style={{ textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {itemsAtRiskData.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 500 }}>{row.code}</td>
                  <td>{row.name}</td>
                  <td>{row.category}</td>
                  <td style={{ textAlign: 'center' }}>{row.demand}</td>
                  <td style={{ textAlign: 'center' }}>{row.stock}</td>
                  <td style={{ textAlign: 'center' }}>{row.diff}</td>
                  <td style={{ textAlign: 'center' }}>
                    {row.risk === 'High Risk' ? (
                      <Badge variant="danger">{row.risk}</Badge>
                    ) : (
                      <Badge variant="success">{row.risk}</Badge>
                    )}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <a href="#" className="action-link">View</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="forecast-card">
          <div className="forecast-card-header">
            <h3 className="forecast-card-title">Forecast Accuracy Trend</h3>
          </div>
          <div className="forecast-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData} margin={{ top: 20, right: 0, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }} 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  formatter={(value: any) => [`${value}%`, 'Accuracy']}
                />
                <Bar dataKey="accuracy" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32}>
                  <LabelList dataKey="accuracy" position="top" formatter={(value: any) => `${value}%`} style={{ fontSize: '11px', fill: '#334155', fontWeight: 600 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forecasting;
