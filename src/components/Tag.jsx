import React from 'react';

const Tag = ({ tag }) => {
  const getTagColor = (tag) => {
    switch (tag.toLowerCase()) {
      case 'important': return 'bg-red-100 text-red-800';
      case 'follow up': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${getTagColor(tag)}`}>
      {tag}
    </span>
  );
};

export default Tag;