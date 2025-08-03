import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StatsSection from './components/StatsSection';
import TableControls from './components/TableController'
import LeadsTable from './components/LeadsTable';
import Pagination from './components/Pegination';
import NewLeadModal from './components/NewLeadModal';

const App = () => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleNewLead = () => {
    setIsNewLeadModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsNewLeadModalOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isProfileDropdownOpen && !event.target.closest('.relative')) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isProfileDropdownOpen]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onProfileClick={handleProfileClick} 
        isDropdownOpen={isProfileDropdownOpen} 
      />
      
      <div className="max-w-7xl mx-auto">
        <div className="bg-white">
          <div className="px-6 py-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Leads Management</h1>
                <p className="text-sm text-gray-500 mt-1 ">Organize leads and track their progress effectively here</p>
              </div>
            </div>
          </div>
          
          <StatsSection />
          <TableControls onNewLead={handleNewLead} />
          <LeadsTable />
          <Pagination />
        </div>
      </div>
      
      <NewLeadModal 
        isOpen={isNewLeadModalOpen} 
        onClose={handleCloseModal} 
      />
    </div>
  );
};

export default App;