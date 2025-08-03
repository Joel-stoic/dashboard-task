import React from 'react';

const StatsCard = ({ label, value, color = "text-gray-900" }) => {
  return (
    <div className="text-center">
      <div className="text-sm text-gray-500 mb-1">{label}</div>
      <div className={`text-2xl font-semibold ${color}`}>{value}</div>
    </div>
  );
};

export default StatsCard;