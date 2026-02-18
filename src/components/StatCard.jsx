// components/StatCard.jsx
import React from 'react';

const StatCard = ({ title, value, icon: Icon, change, color }) => {
  const colors = {
    blue: { bg: '#ebf5ff', text: '#3b82f6' },
    green: { bg: '#e6f7e6', text: '#10b981' },
    purple: { bg: '#f3e8ff', text: '#8b5cf6' },
    orange: { bg: '#fff3e0', text: '#f97316' }
  };

  return (
    <div className="stat-card">
      <div className="stat-info">
        <h3>{title}</h3>
        <div className="stat-value">{value}</div>
        <span className="stat-change">{change}</span>
      </div>
      <div className="stat-icon" style={{ backgroundColor: colors[color].bg }}>
        <Icon size={24} color={colors[color].text} />
      </div>
    </div>
  );
};

export default StatCard;