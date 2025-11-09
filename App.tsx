
import React, { useState } from 'react';
import type { Page, User, UmrahPackage, Transaction } from './types';
import BottomNav from './components/BottomNav';
import HomePage from './components/HomePage';
import PackagesPage from './components/PackagesPage';
import KnowledgePage from './components/KnowledgePage';
import AccountPage from './components/AccountPage';

const MOCK_USER: User = {
  name: 'Ahmad Dahlan',
  currentGold: 10.5,
  targetGold: 25,
  targetPackageName: 'Paket Umroh Safir',
  estimatedValue: 21500000,
};

const MOCK_PACKAGES: UmrahPackage[] = [
  { id: 'safir', name: 'Paket Umroh Safir', goldTarget: 25, details: 'Paket Umroh 9 hari dengan fasilitas hotel bintang 5.', image: 'https://picsum.photos/400/200?random=1', flight: 'Garuda Indonesia', hotel: 'Hotel Hilton Makkah', itinerary: ['Day 1: Arrival', 'Day 2: Makkah Tour', 'Day 3: Umrah'] },
  { id: 'zamrud', name: 'Paket Umroh Zamrud', goldTarget: 20, details: 'Paket Umroh 7 hari ekonomis dan nyaman.', image: 'https://picsum.photos/400/200?random=2', flight: 'Saudia Airlines', hotel: 'Hotel Anjum Makkah', itinerary: ['Day 1: Arrival', 'Day 2: Umrah', 'Day 3: City Tour'] },
  { id: 'berlian', name: 'Paket Umroh Berlian', goldTarget: 35, details: 'Paket Umroh 12 hari plus wisata ke Turki.', image: 'https://picsum.photos/400/200?random=3', flight: 'Turkish Airlines', hotel: 'Hotel Swissotel Makkah', itinerary: ['Day 1-4: Turkey', 'Day 5: Arrival Jeddah', 'Day 6: Umrah'] },
];

const MOCK_TRANSACTIONS: Transaction[] = [
    { id: '1', date: '2024-07-28', type: 'Top Up', amountRp: 500000, amountGold: 0.456 },
    { id: '2', date: '2024-07-25', type: 'Top Up', amountRp: 1000000, amountGold: 0.912 },
    { id: '3', date: '2024-07-20', type: 'Top Up', amountRp: 750000, amountGold: 0.684 },
];


const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [user] = useState<User>(MOCK_USER);
  const [packages] = useState<UmrahPackage[]>(MOCK_PACKAGES);
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);


  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage user={user} transactions={transactions} />;
      case 'packages':
        return <PackagesPage packages={packages} currentGold={user.currentGold} />;
      case 'knowledge':
        return <KnowledgePage />;
      case 'account':
        return <AccountPage user={user} />;
      default:
        return <HomePage user={user} transactions={transactions} />;
    }
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-[#0b132b] text-white flex flex-col relative">
      <main className="flex-grow pb-20">
        {renderPage()}
      </main>
      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
};

export default App;
