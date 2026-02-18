import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const Analytics = () => {
  // Données pour les graphiques
  const monthlyData = [
    { month: 'Jan', revenue: 45000, users: 1200, orders: 350 },
    { month: 'Fév', revenue: 52000, users: 1350, orders: 420 },
    { month: 'Mar', revenue: 48000, users: 1500, orders: 380 },
    { month: 'Avr', revenue: 61000, users: 1680, orders: 490 },
    { month: 'Mai', revenue: 55000, users: 1800, orders: 450 },
    { month: 'Juin', revenue: 67000, users: 2100, orders: 520 },
  ];

  const categoryData = [
    { name: 'Électronique', value: 35 },
    { name: 'Vêtements', value: 25 },
    { name: 'Maison', value: 20 },
    { name: 'Livres', value: 15 },
    { name: 'Sports', value: 5 },
  ];

  const trafficData = [
    { time: '00:00', visitors: 240 },
    { time: '04:00', visitors: 139 },
    { time: '08:00', visitors: 980 },
    { time: '12:00', visitors: 1908 },
    { time: '16:00', visitors: 2800 },
    { time: '20:00', visitors: 2100 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  const stats = [
    { title: 'Revenu total', value: '328,000 DH', change: '+15.3%', icon: '💰' },
    { title: 'Utilisateurs', value: '9,630', change: '+22.5%', icon: '👥' },
    { title: 'Commandes', value: '2,610', change: '+8.2%', icon: '📦' },
    { title: 'Taux de conversion', value: '3.24%', change: '+2.1%', icon: '📈' },
  ];

  return (
    <div className="analytics-container">
      <h1 className="page-title">Analytics Dashboard</h1>

      {/* Stats Cards */}
      <div className="analytics-stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="analytics-stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-details">
              <h3>{stat.title}</h3>
              <div className="stat-value">{stat.value}</div>
              <span className="stat-change">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Graphiques */}
      <div className="charts-row">
        {/* Revenus mensuels */}
        <div className="chart-card">
          <h3>Revenus Mensuels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#8884d8" 
                fill="#8884d8" 
                name="Revenu (DH)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Catégories */}
        <div className="chart-card">
          <h3>Ventes par Catégorie</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={entry => `${entry.name}: ${entry.value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="charts-row">
        {/* Trafic en temps réel */}
        <div className="chart-card">
          <h3>Trafic du Site</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="visitors" 
                stroke="#ff7300" 
                name="Visiteurs"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Comparaison */}
        <div className="chart-card">
          <h3>Utilisateurs vs Commandes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="users" fill="#8884d8" name="Utilisateurs" />
              <Bar yAxisId="right" dataKey="orders" fill="#82ca9d" name="Commandes" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tableau des performances */}
      <div className="performance-table">
        <h3>Performance Mensuelle</h3>
        <table>
          <thead>
            <tr>
              <th>Mois</th>
              <th>Revenu</th>
              <th>Utilisateurs</th>
              <th>Commandes</th>
              <th>Panier moyen</th>
            </tr>
          </thead>
          <tbody>
            {monthlyData.map((item, index) => (
              <tr key={index}>
                <td>{item.month}</td>
                <td>{item.revenue.toLocaleString()} DH</td>
                <td>{item.users}</td>
                <td>{item.orders}</td>
                <td>{Math.round(item.revenue / item.orders)} DH</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;