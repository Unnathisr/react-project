import React, { useState } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import Ledger from './pages/Ledger';
import Payables from './pages/Payables';
import Receivables from './pages/Receivables';
import Reports from './pages/Reports';
import Employees from './pages/Employees';
import Payroll from './pages/Payroll';
import Leave from './pages/Leave';
import Attendance from './pages/Attendance';
import PurchaseOrders from './pages/PurchaseOrders';
import Inventory from './pages/Inventory';
import Vendors from './pages/Vendors';
import Forecasting from './pages/Forecasting';
import ProjectsList from './pages/ProjectsList';
import ResourcePlanning from './pages/ResourcePlanning';
import Users from './pages/Users';
import Roles from './pages/Roles';
import Integrations from './pages/Integrations';
import GeneralSettings from './pages/GeneralSettings';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('general');

  const renderPage = () => {
    switch (activePage) {
      case 'ledger':
        return <Ledger />;
      case 'payables':
        return <Payables />;
      case 'receivables':
        return <Receivables />;
      case 'reports':
        return <Reports />;
      case 'employees':
        return <Employees />;
      case 'payroll':
        return <Payroll />;
      case 'leave':
        return <Leave />;
      case 'attendance':
        return <Attendance />;
      case 'purchase_orders':
        return <PurchaseOrders />;
      case 'inventory':
        return <Inventory />;
      case 'vendors':
        return <Vendors />;
      case 'forecasting':
        return <Forecasting />;
      case 'projects_list':
        return <ProjectsList />;
      case 'resource_planning':
        return <ResourcePlanning />;
      case 'users':
        return <Users />;
      case 'roles':
        return <Roles />;
      case 'integrations':
        return <Integrations />;
      case 'general':
        return <GeneralSettings />;
      default:
        return (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <h2>Page "{activePage}" is under construction.</h2>
          </div>
        );
    }
  };

  return (
    <DashboardLayout activePage={activePage} setActivePage={setActivePage}>
      {renderPage()}
    </DashboardLayout>
  );
}

export default App;
