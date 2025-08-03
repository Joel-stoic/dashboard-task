import React from 'react';

const Avatar = ({ name }) => {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  return (
    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
      <span className="text-white text-xs font-medium">{initials}</span>
    </div>
  );
};

export default Avatar;