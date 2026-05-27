import React from 'react';
import { Menu, Search, Bell, Mail, ChevronDown } from 'lucide-react';
import './Topbar.css';

interface TopbarProps {
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

const Topbar: React.FC<TopbarProps> = ({ isSidebarCollapsed, toggleSidebar }) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-btn" onClick={toggleSidebar}>
          <Menu size={20} />
        </button>
      </div>

      <div className="topbar-center">
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="search-input"
          />
          <div className="search-shortcut">Ctrl + K</div>
        </div>
      </div>

      <div className="topbar-right">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="badge">2</span>
        </button>
        <button className="icon-btn">
          <Mail size={20} />
          <span className="badge">5</span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            <img src="https://ui-avatars.com/api/?name=Admin+User&background=1f6ce6&color=fff" alt="User" />
          </div>
          <div className="user-info">
            <div className="user-name">Admin User</div>
            <div className="user-role">System Administrator</div>
          </div>
          <ChevronDown size={16} className="dropdown-icon" />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
