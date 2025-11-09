
export interface User {
  name: string;
  currentGold: number;
  targetGold: number;
  targetPackageName: string;
  estimatedValue: number;
}

export interface UmrahPackage {
  id: string;
  name: string;
  goldTarget: number;
  details: string;
  image: string;
  flight: string;
  hotel: string;
  itinerary: string[];
}

export interface Transaction {
  id: string;
  date: string;
  type: 'Top Up' | 'Purchase';
  amountRp: number;
  amountGold: number;
}

export type Page = 'home' | 'packages' | 'knowledge' | 'account';
