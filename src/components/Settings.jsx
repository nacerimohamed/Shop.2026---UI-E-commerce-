import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Database,
  Save,
  Eye,
  EyeOff,
  Moon,
  Sun
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  // État pour les formulaires
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    company: 'Acme Inc',
    phone: '+212 6XX XXX XXX',
    bio: 'Full-stack developer passionate about React and modern web technologies.'
  });

  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    pushNotifications: true,
    weeklyReport: false,
    marketingEmails: false
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'data', label: 'Data', icon: Database },
  ];

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const handleNotificationChange = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    });
  };

  const handleSave = () => {
    // Ici vous ajouteriez la logique pour sauvegarder les données
    alert('Settings saved successfully!');
  };

  const renderTabContent = () => {
    switch(activeTab) {
      case 'profile':
        return (
          <div className="settings-form">
            <h2>Profile Settings</h2>
            <p className="form-description">Manage your personal information</p>
            
            <div className="profile-picture-section">
              <div className="profile-picture">
                <img src="" alt="Profile" />
              </div>
              <button className="btn-secondary">
                Change Photo
              </button>
            </div>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  placeholder="Enter your email"
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Company</label>
              <input
                type="text"
                name="company"
                value={profileData.company}
                onChange={handleProfileChange}
                placeholder="Enter your company name"
              />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                value={profileData.bio}
                onChange={handleProfileChange}
                placeholder="Tell us about yourself"
                rows="4"
              />
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="settings-form">
            <h2>Notification Settings</h2>
            <p className="form-description">Choose how you want to be notified</p>

            <div className="notification-options">
              <div className="notification-option">
                <div className="option-info">
                  <Bell size={20} />
                  <div>
                    <h4>Email Alerts</h4>
                    <p>Receive email notifications for important updates</p>
                  </div>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifications.emailAlerts}
                    onChange={() => handleNotificationChange('emailAlerts')}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="notification-option">
                <div className="option-info">
                  <Bell size={20} />
                  <div>
                    <h4>Push Notifications</h4>
                    <p>Receive push notifications in your browser</p>
                  </div>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifications.pushNotifications}
                    onChange={() => handleNotificationChange('pushNotifications')}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="notification-option">
                <div className="option-info">
                  <Bell size={20} />
                  <div>
                    <h4>Weekly Report</h4>
                    <p>Receive a weekly summary of your activity</p>
                  </div>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifications.weeklyReport}
                    onChange={() => handleNotificationChange('weeklyReport')}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="notification-option">
                <div className="option-info">
                  <Bell size={20} />
                  <div>
                    <h4>Marketing Emails</h4>
                    <p>Receive emails about new features and promotions</p>
                  </div>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifications.marketingEmails}
                    onChange={() => handleNotificationChange('marketingEmails')}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="settings-form">
            <h2>Security Settings</h2>
            <p className="form-description">Manage your password and security preferences</p>

            <div className="form-group password-field">
              <label>Current Password</label>
              <div className="password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  name="current"
                  value={passwordData.current}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="toggle-password"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                name="new"
                value={passwordData.new}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
              />
            </div>

            <div className="form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirm"
                value={passwordData.confirm}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
              />
            </div>

            <div className="security-option">
              <div className="option-info">
                <Shield size={20} />
                <div>
                  <h4>Two-Factor Authentication</h4>
                  <p>Add an extra layer of security to your account</p>
                </div>
              </div>
              <button className="btn-secondary">Enable 2FA</button>
            </div>
          </div>
        );

      case 'appearance':
        return (
          <div className="settings-form">
            <h2>Appearance Settings</h2>
            <p className="form-description">Customize how the dashboard looks</p>

            <div className="theme-options">
              <div 
                className={`theme-option ${!darkMode ? 'active' : ''}`}
                onClick={() => setDarkMode(false)}
              >
                <Sun size={24} />
                <span>Light Mode</span>
              </div>
              <div 
                className={`theme-option ${darkMode ? 'active' : ''}`}
                onClick={() => setDarkMode(true)}
              >
                <Moon size={24} />
                <span>Dark Mode</span>
              </div>
            </div>

            <div className="form-group">
              <label>Color Scheme</label>
              <select className="form-select">
                <option>Default Blue</option>
                <option>Green</option>
                <option>Purple</option>
                <option>Orange</option>
              </select>
            </div>

            <div className="form-group">
              <label>Font Size</label>
              <select className="form-select">
                <option>Small</option>
                <option selected>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="settings-container">
      <h1 className="page-title">Settings</h1>
      
      <div className="settings-layout">
        {/* Sidebar avec les onglets */}
        <div className="settings-sidebar">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Contenu principal */}
        <div className="settings-content">
          {renderTabContent()}
          
          <div className="settings-actions">
            <button className="btn-primary" onClick={handleSave}>
              <Save size={20} />
              Save Changes
            </button>
            <button className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;