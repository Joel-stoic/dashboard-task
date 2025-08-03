import React from 'react';
import StatsCard from './StatsCard';

const StatsSection = () => {
  const stats = [
    { label: "New", value: "127" },
    { label: "Contacted", value: "705k" },
    { label: "Qualified", value: "249k" },
    { label: "Working", value: "57k" },
    { label: "Proposal Sent", value: "1.1k" },
    { label: "Customer", value: "3.7k", color: "text-green-600" },
    { label: "Lost Leads", value: "5.2k", color: "text-red-600" }
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-6">
      <div className="grid grid-cols-7 gap-8">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
    </div>
  );
};

export default StatsSection;