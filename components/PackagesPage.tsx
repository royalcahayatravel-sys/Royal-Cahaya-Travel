
import React from 'react';
import type { UmrahPackage } from '../types';

interface PackagesPageProps {
  packages: UmrahPackage[];
  currentGold: number;
}

const PackageCard: React.FC<{ pkg: UmrahPackage; currentGold: number }> = ({ pkg, currentGold }) => {
  const isSufficient = currentGold >= pkg.goldTarget;
  return (
    <div className="bg-[#1c2541] rounded-xl overflow-hidden shadow-lg mb-6">
      <img src={pkg.image} alt={pkg.name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold text-yellow-400">{pkg.name}</h3>
        <p className="text-gray-300 mt-1">Target: <span className="font-semibold">{pkg.goldTarget} Gram Emas</span></p>
        <p className="text-sm text-gray-400 mt-2">{pkg.details}</p>
        <div className="mt-4 flex flex-col space-y-2 text-sm text-gray-300">
          <p><strong>Penerbangan:</strong> {pkg.flight}</p>
          <p><strong>Hotel:</strong> {pkg.hotel}</p>
        </div>
        <button 
          disabled={!isSufficient}
          className={`w-full mt-4 py-3 rounded-lg font-semibold transition-colors duration-300 ${isSufficient ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-lg' : 'bg-gray-600 text-gray-400 cursor-not-allowed'}`}
        >
          {isSufficient ? 'Kunci Paket Sekarang' : 'Tabungan Belum Cukup'}
        </button>
      </div>
    </div>
  );
};

const PackagesPage: React.FC<PackagesPageProps> = ({ packages, currentGold }) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6 text-white">Pilihan Paket Umroh</h1>
      <div>
        {packages.map(pkg => (
          <PackageCard key={pkg.id} pkg={pkg} currentGold={currentGold} />
        ))}
      </div>
    </div>
  );
};

export default PackagesPage;
