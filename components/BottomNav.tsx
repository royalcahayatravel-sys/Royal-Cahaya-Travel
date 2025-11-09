
import React from 'react';
import type { Page } from '../types';
import { HomeIcon, KaabaIcon, BookIcon, UserIcon } from './Icons';

interface BottomNavProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-1/4 pt-2 pb-1 transition-colors duration-200 ${isActive ? 'text-[#e2b34a]' : 'text-gray-400'}`}
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activePage, setActivePage }) => {
  const navItems = [
    { id: 'home', label: 'Beranda', icon: <HomeIcon className="h-6 w-6" /> },
    { id: 'packages', label: 'Paket Umroh', icon: <KaabaIcon className="h-6 w-6" /> },
    { id: 'knowledge', label: 'Manasik & Ilmu', icon: <BookIcon className="h-6 w-6" /> },
    { id: 'account', label: 'Akun Saya', icon: <UserIcon className="h-6 w-6" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-[#1c2541] border-t border-gray-700 shadow-lg">
      <div className="flex justify-around">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            isActive={activePage === item.id}
            onClick={() => setActivePage(item.id as Page)}
          />
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
