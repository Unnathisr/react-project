import React, { useState } from 'react';
import { 
  RotateCcw, 
  Save, 
  Globe, 
  Receipt, 
  FileText, 
  GitMerge, 
  Database,
  Lock,
  Key,
  Shield,
  Users,
  Activity,
  Clock,
  HardDrive,
  ChevronRight,
  Check,
  ToggleRight,
  ToggleLeft
} from 'lucide-react';
import './GeneralSettings.css';

const GeneralSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('company');
  
  // Form states (simplified for UI demonstration)
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [dataExport, setDataExport] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  
  const [emailNotif, setEmailNotif] = useState(true);
  const [inAppNotif, setInAppNotif] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(false);
  const [weeklyReports, setWeeklyReports] = useState(true);
  const [systemAlerts, setSystemAlerts] = useState(true);

  return (
    <div className="settings-page">
      <div className="page-header">
        <div className="header-title">
          <h1>General Settings</h1>
          <div className="breadcrumbs">
            <span>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span>Settings</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span style={{ color: '#1e293b' }}>General</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <RotateCcw size={16} style={{ marginRight: '8px' }} /> Reset
          </button>
          <button className="btn-primary">
             Save Changes
          </button>
        </div>
      </div>

      <div className="settings-tabs">
        <button 
          className={`settings-tab ${activeTab === 'company' ? 'active' : ''}`}
          onClick={() => setActiveTab('company')}
        >
          Company Settings
        </button>
        <button 
          className={`settings-tab ${activeTab === 'system' ? 'active' : ''}`}
          onClick={() => setActiveTab('system')}
        >
          System Preferences
        </button>
        <button 
          className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          Security
        </button>
        <button 
          className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
        <button 
          className={`settings-tab ${activeTab === 'backup' ? 'active' : ''}`}
          onClick={() => setActiveTab('backup')}
        >
          Backup & Restore
        </button>
        <button 
          className={`settings-tab ${activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => setActiveTab('audit')}
        >
          Audit Logs
        </button>
      </div>

      <div className="settings-grid">
        <div className="settings-col">
          <div className="settings-card">
            <h3 className="card-title">Company Information</h3>
            <div className="form-group">
              <label>Company Name</label>
              <input type="text" defaultValue="Enterprise AI-Powered Cloud ERP Suite" className="form-input" />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Company Code</label>
                <input type="text" defaultValue="ERP-001" className="form-input" />
              </div>
              <div className="form-group">
                <label>Industry</label>
                <select className="form-select" defaultValue="Technology">
                  <option value="Technology">Technology</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Retail">Retail</option>
                  <option value="Healthcare">Healthcare</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Timezone</label>
                <select className="form-select" defaultValue="IST">
                  <option value="IST">(UTC+05:30) Asia/Kolkata</option>
                  <option value="UTC">UTC</option>
                  <option value="PST">(UTC-08:00) Pacific Time</option>
                </select>
              </div>
              <div className="form-group">
                <label>Currency</label>
                <select className="form-select" defaultValue="USD">
                  <option value="USD">USD - US Dollar ($)</option>
                  <option value="EUR">EUR - Euro (€)</option>
                  <option value="INR">INR - Indian Rupee (₹)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Fiscal Year Start</label>
              <input type="text" defaultValue="January 1" className="form-input" />
            </div>
          </div>

          <div className="settings-card">
            <h3 className="card-title">Regional Settings</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Date Format</label>
                <select className="form-select" defaultValue="MMM DD, YYYY">
                  <option value="MMM DD, YYYY">MMM DD, YYYY (May 20, 2024)</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY (20/05/2024)</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY (05/20/2024)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Time Format</label>
                <select className="form-select" defaultValue="12">
                  <option value="12">12 Hour (10:30 AM)</option>
                  <option value="24">24 Hour (10:30)</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Language</label>
                <select className="form-select" defaultValue="English">
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                </select>
              </div>
              <div className="form-group">
                <label>Number Format</label>
                <select className="form-select" defaultValue="comma">
                  <option value="comma">1,234.56</option>
                  <option value="dot">1.234,56</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="settings-col">
          <div className="settings-card">
            <h3 className="card-title">System Preferences</h3>
            
            <div className="preference-item">
              <div className="preference-info">
                <Shield size={18} className="preference-icon" />
                <div>
                  <div className="preference-title">Enable Multi-Factor Authentication</div>
                  <div className="preference-desc">Require MFA for all user logins</div>
                </div>
              </div>
              <button 
                className={`toggle-btn ${mfaEnabled ? 'active' : ''}`}
                onClick={() => setMfaEnabled(!mfaEnabled)}
              >
                <div className="toggle-thumb"></div>
              </button>
            </div>

            <div className="preference-item">
              <div className="preference-info">
                <Clock size={18} className="preference-icon" />
                <div className="preference-title">Session Timeout (minutes)</div>
              </div>
              <input type="number" className="form-input short-input" defaultValue={30} />
            </div>

            <div className="preference-item">
              <div className="preference-info">
                <Database size={18} className="preference-icon" />
                <div>
                  <div className="preference-title">Allow Data Export</div>
                  <div className="preference-desc">Allow users to export reports and data</div>
                </div>
              </div>
              <button 
                className={`toggle-btn ${dataExport ? 'active' : ''}`}
                onClick={() => setDataExport(!dataExport)}
              >
                <div className="toggle-thumb"></div>
              </button>
            </div>

            <div className="preference-item">
              <div className="preference-info">
                <Save size={18} className="preference-icon" />
                <div>
                  <div className="preference-title">Auto Save Drafts</div>
                  <div className="preference-desc">Automatically save form drafts</div>
                </div>
              </div>
              <button 
                className={`toggle-btn ${autoSave ? 'active' : ''}`}
                onClick={() => setAutoSave(!autoSave)}
              >
                <div className="toggle-thumb"></div>
              </button>
            </div>

            <div className="preference-item">
              <div className="preference-info">
                <FileText size={18} className="preference-icon" />
                <div className="preference-title">Default Items Per Page</div>
              </div>
              <select className="form-select short-input" defaultValue="10">
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>

            <div className="preference-item">
              <div className="preference-info">
                <Activity size={18} className="preference-icon" />
                <div className="preference-title">Enable Dark Mode</div>
              </div>
              <button 
                className={`toggle-btn ${darkMode ? 'active' : ''}`}
                onClick={() => setDarkMode(!darkMode)}
              >
                <div className="toggle-thumb"></div>
              </button>
            </div>
          </div>

          <div className="settings-card">
            <h3 className="card-title">Notifications</h3>
            
            <div className="checkbox-list">
              <label className="checkbox-item">
                <div className={`checkbox ${emailNotif ? 'checked' : ''}`} onClick={() => setEmailNotif(!emailNotif)}>
                  {emailNotif && <Check size={12} />}
                </div>
                <span>Email Notifications</span>
              </label>
              
              <label className="checkbox-item">
                <div className={`checkbox ${inAppNotif ? 'checked' : ''}`} onClick={() => setInAppNotif(!inAppNotif)}>
                  {inAppNotif && <Check size={12} />}
                </div>
                <span>In-App Notifications</span>
              </label>
              
              <label className="checkbox-item">
                <div className={`checkbox ${dailyDigest ? 'checked' : ''}`} onClick={() => setDailyDigest(!dailyDigest)}>
                  {dailyDigest && <Check size={12} />}
                </div>
                <span>Daily Digest</span>
              </label>
              
              <label className="checkbox-item">
                <div className={`checkbox ${weeklyReports ? 'checked' : ''}`} onClick={() => setWeeklyReports(!weeklyReports)}>
                  {weeklyReports && <Check size={12} />}
                </div>
                <span>Weekly Reports</span>
              </label>
              
              <label className="checkbox-item">
                <div className={`checkbox ${systemAlerts ? 'checked' : ''}`} onClick={() => setSystemAlerts(!systemAlerts)}>
                  {systemAlerts && <Check size={12} />}
                </div>
                <span>System Alerts</span>
              </label>
            </div>
          </div>
          
          <div className="settings-card">
            <h3 className="card-title">Security & Access</h3>
            
            <div className="security-item">
              <Lock size={18} className="security-icon" />
              <div className="security-content">
                <div className="security-title">Password Policy</div>
                <div className="security-desc text-green">Strong (8+ chars, symbols, numbers)</div>
              </div>
              <ChevronRight size={16} className="text-slate-400" />
            </div>

            <div className="security-item">
              <Key size={18} className="security-icon" />
              <div className="security-content">
                <div className="security-title">Login Attempts Limit</div>
              </div>
              <input type="number" className="form-input short-input" defaultValue={5} />
            </div>

            <div className="security-item">
              <Shield size={18} className="security-icon" />
              <div className="security-content">
                <div className="security-title">IP Whitelist</div>
                <div className="security-desc">Manage allowed IP addresses</div>
              </div>
              <ChevronRight size={16} className="text-slate-400" />
            </div>

            <div className="security-item">
              <Users size={18} className="security-icon" />
              <div className="security-content">
                <div className="security-title">Role-Based Access</div>
                <div className="security-desc">Granular permissions enabled</div>
              </div>
              <ChevronRight size={16} className="text-slate-400" />
            </div>
          </div>
        </div>

        <div className="settings-sidebar">
          <div className="settings-card">
            <h3 className="card-title">Quick Settings</h3>
            <div className="quick-settings-list">
              <div className="quick-setting-link">
                <div className="quick-setting-icon bg-blue-50 text-blue-500">
                  <Globe size={16} />
                </div>
                <div className="quick-setting-content">
                  <div className="quick-setting-title">Manage Countries</div>
                  <div className="quick-setting-desc">Add & edit countries</div>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>

              <div className="quick-setting-link">
                <div className="quick-setting-icon bg-blue-50 text-blue-500">
                  <Receipt size={16} />
                </div>
                <div className="quick-setting-content">
                  <div className="quick-setting-title">Tax Configuration</div>
                  <div className="quick-setting-desc">GST, VAT, Tax rates</div>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>

              <div className="quick-setting-link">
                <div className="quick-setting-icon bg-blue-50 text-blue-500">
                  <FileText size={16} />
                </div>
                <div className="quick-setting-content">
                  <div className="quick-setting-title">Document Numbering</div>
                  <div className="quick-setting-desc">Invoice, PO, etc.</div>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>

              <div className="quick-setting-link">
                <div className="quick-setting-icon bg-blue-50 text-blue-500">
                  <GitMerge size={16} />
                </div>
                <div className="quick-setting-content">
                  <div className="quick-setting-title">Approval Workflows</div>
                  <div className="quick-setting-desc">Manage approval chains</div>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>

              <div className="quick-setting-link">
                <div className="quick-setting-icon bg-blue-50 text-blue-500">
                  <Database size={16} />
                </div>
                <div className="quick-setting-content">
                  <div className="quick-setting-title">Data Retention</div>
                  <div className="quick-setting-desc">Backup & retention policies</div>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </div>
            </div>
          </div>

          <div className="settings-card">
            <h3 className="card-title">System Health</h3>
            <div className="health-metrics-list">
              <div className="health-metric">
                <Database size={16} className="text-slate-400" />
                <span className="health-metric-label">Database Status</span>
                <span className="health-status-pill healthy">Healthy</span>
              </div>
              <div className="health-metric">
                <Clock size={16} className="text-slate-400" />
                <span className="health-metric-label">Last Backup</span>
                <span className="health-metric-value">May 20, 2024 02:00 AM</span>
              </div>
              <div className="health-metric">
                <HardDrive size={16} className="text-slate-400" />
                <span className="health-metric-label">Storage Used</span>
                <span className="health-metric-value">62% (124 GB / 200 GB)</span>
              </div>
              <div className="health-metric">
                <Activity size={16} className="text-green-500" />
                <span className="health-metric-label">Uptime</span>
                <span className="health-metric-value">99.9%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
