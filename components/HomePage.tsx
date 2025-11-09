
import React, { useState } from 'react';
import type { User, Transaction } from '../types';
import { UserIcon, DollarIcon, KaabaIcon, ClockIcon, ChartIcon } from './Icons';

interface HomePageProps {
  user: User;
  transactions: Transaction[];
}

const Logo: React.FC = () => (
    <div className="flex items-center space-x-2">
        <svg height="30" viewBox="0 0 210 210">
            <path fill="#e2b34a" d="M105,0 C47.101,0 0,47.101 0,105 C0,162.899 47.101,210 105,210 C162.899,210 210,162.899 210,105 C210,47.101 162.899,0 105,0 Z M105,190 C58.243,190 20,151.757 20,105 C20,58.243 58.243,20 105,20 C151.757,20 190,58.243 190,105 C190,151.757 151.757,190 105,190 Z"/>
            <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fontSize="60" fill="#e2b34a" fontFamily="serif">RCT</text>
        </svg>
        <div>
            <h1 className="text-sm font-bold text-white tracking-wider">ROYAL CAHAYA TRAVEL</h1>
            <p className="text-xs text-gray-300">Ibadah Semurni Emas</p>
        </div>
    </div>
);

const GoldProgress: React.FC<{ current: number; total: number }> = ({ current, total }) => {
    const progress = Math.min(current / total, 1);
    const angle = 150 + (240 * progress);
    const largeArcFlag = 240 * progress <= 180 ? '0' : '1';

    const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
        const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
        return {
            x: centerX + (radius * Math.cos(angleInRadians)),
            y: centerY + (radius * Math.sin(angleInRadians)),
        };
    };

    const endPoint = polarToCartesian(100, 100, 80, angle);

    const pathD = `M ${polarToCartesian(100, 100, 80, 150).x} ${polarToCartesian(100, 100, 80, 150).y} A 80 80 0 ${largeArcFlag} 1 ${endPoint.x} ${endPoint.y}`;

    return (
        <div className="relative w-full h-48">
            <svg viewBox="0 0 200 120" className="absolute inset-x-0 top-0 w-full h-full">
                <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FDE08D" />
                        <stop offset="100%" stopColor="#DF9F28" />
                    </linearGradient>
                </defs>
                <path d={pathD} fill="none" stroke="url(#goldGradient)" strokeWidth="20" strokeLinecap="round" />
            </svg>
        </div>
    );
};

const HomePage: React.FC<HomePageProps> = ({ user, transactions }) => {
  const [activeTab, setActiveTab] = useState<'actions' | 'history'>('actions');

  return (
    <div className="p-4 flex flex-col h-full space-y-6 bg-[#0b132b]">
      <header className="flex justify-between items-center">
        <Logo />
        <button className="p-2 rounded-full bg-gray-700/50">
          <UserIcon className="h-6 w-6 text-gray-300" />
        </button>
      </header>
      
      <section className="text-center bg-[#1c2541] p-4 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold text-gray-200">Tabungan Emas Saya</h2>
        <div className="relative">
            <GoldProgress current={user.currentGold} total={user.targetGold} />
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-4">
                <p className="text-3xl font-bold text-white">
                    <span className="text-yellow-400">{user.currentGold.toFixed(1)}</span> / {user.targetGold} <span className="text-xl">Gram</span>
                </p>
                <p className="text-sm text-gray-300 mt-1">{user.targetPackageName}</p>
                <p className="text-xs text-gray-400">Estimasi Nilai: Rp {user.estimatedValue.toLocaleString('id-ID')}</p>
            </div>
        </div>
      </section>

      <section className="bg-[#1c2541] p-4 rounded-xl shadow-lg flex justify-between items-center">
        <div>
            <p className="text-sm text-gray-400">Harga Emas Hari Ini</p>
            <p className="text-xl font-bold text-white">Rp 1,095,000 <span className="text-base font-normal">/ Gram</span></p>
            <p className="text-sm text-green-400">+0.85%</p>
        </div>
        <ChartIcon className="h-10 w-10 text-yellow-400" />
      </section>

      <section>
        <div className="flex border-b border-gray-700">
            <button onClick={() => setActiveTab('actions')} className={`w-1/2 py-2 text-sm font-medium ${activeTab === 'actions' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-400'}`}>
                Quick Action
            </button>
            <button onClick={() => setActiveTab('history')} className={`w-1/2 py-2 text-sm font-medium ${activeTab === 'history' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-400'}`}>
                Riwayat Transaksi
            </button>
        </div>

        {activeTab === 'actions' && (
            <div className="grid grid-cols-2 gap-4 mt-4">
                <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl text-black font-semibold shadow-md">
                    <DollarIcon className="h-8 w-8 mb-2" />
                    <span>Top Up Emas</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl text-black font-semibold shadow-md">
                    <div className="relative">
                        <KaabaIcon className="h-8 w-8 mb-2" />
                        <ClockIcon className="absolute -bottom-1 -right-1 h-4 w-4 bg-yellow-500 rounded-full p-0.5" />
                    </div>
                    <span>Riwayat Transaksi</span>
                </button>
            </div>
        )}
        
        {activeTab === 'history' && (
            <div className="mt-4 space-y-3">
                {transactions.map(tx => (
                    <div key={tx.id} className="flex justify-between items-center bg-[#1c2541] p-3 rounded-lg">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-yellow-500/20 rounded-full">
                                <DollarIcon className="h-5 w-5 text-yellow-400" />
                            </div>
                            <div>
                                <p className="font-semibold text-white">{tx.type}</p>
                                <p className="text-xs text-gray-400">{tx.date}</p>
                            </div>
                        </div>
                        <div className="text-right">
                             <p className="font-semibold text-green-400">+ {tx.amountGold.toFixed(3)} gr</p>
                             <p className="text-xs text-gray-400">Rp {tx.amountRp.toLocaleString('id-ID')}</p>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
