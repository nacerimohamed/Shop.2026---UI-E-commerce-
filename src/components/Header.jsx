import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-search">
        <Search size={20} color="#666" />
        <input type="text" placeholder="Search..." />
      </div>
      <div className="header-profile">
        <Bell size={20} color="#666" />
        <div className="profile-info">
          <User size={20} color="#666" />
          <span>John Doe</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
