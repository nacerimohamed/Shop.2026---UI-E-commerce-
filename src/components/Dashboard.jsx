// components/Dashboard.jsx
import React from 'react';
import StatCard from './StatCard';
import Chart from './Chart';
import RecentActivities from './RecentActivities';
import { Users, ShoppingCart, DollarSign, Activity } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Total Users', value: '12,345', icon: Users, change: '+12%', color: 'blue' },
    { title: 'Orders', value: '1,234', icon: ShoppingCart, change: '+23%', color: 'green' },
    { title: 'Revenue', value: '$89,432', icon: DollarSign, change: '+8%', color: 'purple' },
    { title: 'Active Now', value: '573', icon: Activity, change: '+5%', color: 'orange' },
  ];

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard Overview</h1>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <h3>Revenue Overview</h3>
          <Chart type="line" />
        </div>
        <div className="chart-container">
          <h3>Sales Distribution</h3>
          <Chart type="pie" />
        </div>
      </div>

      <RecentActivities />
    </div>
  );
};

export default Dashboard;