import React from 'react';
import { Search, Menu } from 'lucide-react';

const Header = ({ onProfileClick, isDropdownOpen }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Menu className="h-6 w-6 text-gray-600 cursor-pointer" />
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search"
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div className="relative">
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={onProfileClick}
          >
            <span className="text-sm font-medium text-gray-700">Pamela Cain</span>
            <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">PC</span>
            </div>
          </div>
          
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Account</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Billing</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Settings</a>
              <hr className="my-1" />
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Logout</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;