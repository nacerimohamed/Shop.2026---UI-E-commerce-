import React from 'react';

const RecentActivities = () => {
  const activities = [
    { id: 1, text: 'New user registered', time: '5 minutes ago', type: 'success' },
    { id: 2, text: 'Order #1234 completed', time: '15 minutes ago', type: 'info' },
    { id: 3, text: 'Payment received', time: '1 hour ago', type: 'success' },
    { id: 4, text: 'New product added', time: '2 hours ago', type: 'warning' },
    { id: 5, text: 'Server backup completed', time: '3 hours ago', type: 'info' },
  ];

  return (
    <div className="activities">
      <h3>Recent Activities</h3>
      {activities.map((activity) => (
        <div key={activity.id} className="activity-item">
          <div className={`activity-dot ${activity.type}`}></div>
          <div className="activity-content">
            <p>{activity.text}</p>
            <small>{activity.time}</small>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentActivities;