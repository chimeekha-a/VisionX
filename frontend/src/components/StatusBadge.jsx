import React from 'react';

const StatusBadge = ({ type, value }) => {
  const getStyles = () => {
    if (value === 'High' || value === 'Critical') return 'bg-red-500/10 text-red-500 border-red-500/20';
    if (value === 'Fixed') return 'bg-green-500/10 text-green-500 border-green-500/20';
    if (value === 'Assigned') return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
  };

  return (
    <span className={`px-2 py-1 rounded border text-[10px] font-bold uppercase ${getStyles()}`}>
      {value}
    </span>
  );
};

export default StatusBadge;