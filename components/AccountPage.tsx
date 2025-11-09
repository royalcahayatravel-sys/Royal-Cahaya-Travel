
import React from 'react';
import type { User } from '../types';
import { ChevronRightIcon } from './Icons';

interface AccountPageProps {
  user: User;
}

const AccountOption: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <button className="w-full flex justify-between items-center text-left bg-[#1c2541] p-4 rounded-xl shadow-lg">
        <span className="text-white">{children}</span>
        <ChevronRightIcon className="h-5 w-5 text-gray-500" />
    </button>
);


const AccountPage: React.FC<AccountPageProps> = ({ user }) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6 text-white">Akun Saya</h1>
      
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center mb-4">
            <span className="text-4xl font-bold text-black">{user.name.charAt(0)}</span>
        </div>
        <h2 className="text-xl font-semibold text-white">{user.name}</h2>
        <p className="text-gray-400">Calon Jamaah Umroh</p>
      </div>

      <div className="space-y-4">
        <AccountOption>Profil Pengguna</AccountOption>
        <AccountOption>Data Jamaah (KTP, Paspor)</AccountOption>
        <AccountOption>Pengaturan Keamanan</AccountOption>
        <AccountOption>Hubungi Kami</AccountOption>
      </div>

      <div className="mt-8 text-center">
        <button className="text-red-400 hover:text-red-300 transition-colors">
            Keluar
        </button>
      </div>
    </div>
  );
};

export default AccountPage;
