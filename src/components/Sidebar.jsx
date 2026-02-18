import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart3, 
  Settings, 
  Users, 
  ShoppingCart,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  Moon,
  Sun
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Menu items
  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  // Check if mobile on resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth <= 768) {
        setIsCollapsed(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Ripple effect function
  const createRipple = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    ripple.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    ripple.className = 'ripple';

    const existingRipple = button.querySelector('.ripple');
    if (existingRipple) {
      existingRipple.remove();
    }

    button.appendChild(ripple);

    // Remove ripple after animation
    setTimeout(() => {
      if (ripple && ripple.parentNode) {
        ripple.remove();
      }
    }, 600);
  };

  // Toggle sidebar collapse
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  // Handle navigation click
  const handleNavClick = (e) => {
    createRipple(e);
    if (isMobile) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      {isMobile && (
        <button 
          className="menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
        </button>
      )}

      {/* Sidebar */}
      <div 
        className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isOpen ? 'open' : ''}`}
        style={{
          width: isMobile 
            ? (isOpen ? '280px' : '0') 
            : (isCollapsed ? '80px' : '280px'),
          padding: isMobile && !isOpen ? '0' : '2rem 1rem'
        }}
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <span className="logo-icon">⚡</span>
          {(!isCollapsed || isMobile) && <span>Dashboard</span>}
        </div>

        {/* Collapse Toggle (Desktop only) */}
        {!isMobile && (
          <button 
            className="collapse-toggle"
            onClick={toggleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        )}

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={handleNavClick}
                data-tooltip={isCollapsed ? item.label : undefined}
                style={{ '--item-index': index }}
              >
                <Icon size={20} />
                {(!isCollapsed || isMobile) && <span>{item.label}</span>}
                
                {/* Active Indicator */}
                {isActive && <span className="active-indicator" />}
              </Link>
            );
          })}
        </nav>

        {/* Separator */}
        <div className="nav-separator" />

        {/* Bottom Section */}
        <div className="sidebar-footer">
          {/* Notifications */}
          <div className="notification-badge">
            <Bell size={20} />
            <span className="badge">3</span>
            {(!isCollapsed || isMobile) && <span>Notifications</span>}
          </div>

          {/* Dark Mode Toggle */}
          <div className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            {(!isCollapsed || isMobile) && (
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            )}
          </div>

          {/* User Info */}
          <div className="user-info">
            <div className="user-avatar">
              <span>JD</span>
            </div>
            {(!isCollapsed || isMobile) && (
              <div className="user-details">
                <div className="user-name">John Doe</div>
                <div className="user-role">Admin</div>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button className="logout-btn">
            <LogOut size={20} />
            {(!isCollapsed || isMobile) && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;