
import React from 'react';
import { BookIcon, KaabaIcon, ChevronRightIcon } from './Icons';

const KnowledgeItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-[#1c2541] p-4 rounded-xl shadow-lg flex items-center space-x-4">
        <div className="p-3 bg-yellow-500/20 rounded-full">
            {icon}
        </div>
        <div className="flex-grow">
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-sm text-gray-400">{description}</p>
        </div>
        <ChevronRightIcon className="h-6 w-6 text-gray-500" />
    </div>
);

const KnowledgePage: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6 text-white">Manasik & Ilmu</h1>
      <div className="space-y-4">
        <KnowledgeItem 
            icon={<BookIcon className="h-6 w-6 text-yellow-400" />}
            title="Panduan Manasik Umroh"
            description="Langkah-demi-langkah pelaksanaan Umroh."
        />
        <KnowledgeItem 
            icon={<KaabaIcon className="h-6 w-6 text-yellow-400" />}
            title="Kumpulan Doa"
            description="Doa-doa pilihan selama di Tanah Suci."
        />
        <KnowledgeItem 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
            title="Jadwal Sholat"
            description="Waktu sholat akurat untuk lokasi Anda."
        />
        <KnowledgeItem 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.8 11.25l.33.66a2 2 0 003.74 0l.33-.66m-4.4 0h4.4m-4.4 0l-2.06-4.12a2 2 0 01.15-2.26l.29-.44a2 2 0 012.74-.73l.82.36a2 2 0 001.98 0l.82-.36a2 2 0 012.74.73l.29.44a2 2 0 01.15 2.26l-2.06 4.12" /></svg>}
            title="Tips & Artikel"
            description="Informasi bermanfaat seputar ibadah."
        />
      </div>
    </div>
  );
};

export default KnowledgePage;
