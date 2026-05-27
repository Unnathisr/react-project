import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  CreditCard,
  Briefcase,
  Users,
  Calendar,
  Clock,
  ShoppingCart,
  Package,
  TrendingUp,
  Settings,
  Shield,
  Plug,
  ChevronLeft,
  PieChart,
  FileText
} from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, isCollapsed, setIsCollapsed }) => {
  const navGroups = [
    {
      title: 'FINANCE',
      items: [
        { id: 'ledger', label: 'Ledger', icon: BookOpen },
        { id: 'payables', label: 'Payables', icon: CreditCard },
        { id: 'receivables', label: 'Receivables', icon: Briefcase },
        { id: 'reports', label: 'Reports', icon: FileText },
      ],
    },
    {
      title: 'HR',
      items: [
        { id: 'employees', label: 'Employees', icon: Users },
        { id: 'payroll', label: 'Payroll', icon: PieChart },
        { id: 'leave', label: 'Leave', icon: Calendar },
        { id: 'attendance', label: 'Attendance', icon: Clock },
      ],
    },
    {
      title: 'SUPPLY CHAIN',
      items: [
        { id: 'purchase_orders', label: 'Purchase Orders', icon: ShoppingCart },
        { id: 'inventory', label: 'Inventory', icon: Package },
        { id: 'vendors', label: 'Vendors', icon: Users },
        { id: 'forecasting', label: 'Forecasting', icon: TrendingUp },
      ],
    },
    {
      title: 'PROJECTS',
      items: [
        { id: 'projects_list', label: 'Projects List', icon: Briefcase },
        { id: 'resource_planning', label: 'Resource Planning', icon: Users },
      ],
    },
    {
      title: 'SETTINGS',
      items: [
        { id: 'users', label: 'Users', icon: Users },
        { id: 'roles', label: 'Roles', icon: Shield },
        { id: 'integrations', label: 'Integrations', icon: Plug },
        { id: 'general', label: 'General', icon: Settings },
      ],
    },
  ];

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon"></div>
          {!isCollapsed && <span className="logo-text">ERPSystem</span>}
        </div>
      </div>

      <div className="sidebar-scrollable">
        <div className="nav-item-single">
          <button
            className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
            title="Dashboard"
          >
            <LayoutDashboard size={20} />
            {!isCollapsed && <span>Dashboard</span>}
          </button>
        </div>

        {navGroups.map((group, index) => (
          <div key={index} className="nav-group">
            {!isCollapsed && <div className="nav-group-title">{group.title}</div>}
            {isCollapsed && <div className="nav-group-divider"></div>}

            <div className="nav-items">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                    onClick={() => setActivePage(item.id)}
                    title={item.label}
                  >
                    <Icon size={20} />
                    {!isCollapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <button className="collapse-btn" onClick={() => setIsCollapsed(!isCollapsed)}>
          <ChevronLeft size={20} className={`collapse-icon ${isCollapsed ? 'rotated' : ''}`} />
          {!isCollapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
