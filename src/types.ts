export interface CoconutImage {
  src: string;
  bg: string;
  panel: string;
  title: string;
  tagline: string;
  description: string;
}

export type CarouselRole = 'center' | 'left' | 'right' | 'back';

export interface Customer {
  id: string;
  name: string;
  phoneNumber: string;
  address: string;
  balanceAmount: number; // Positive is what they owe
  lastPurchased: string; // ISO String or Date
}

export interface Transaction {
  id: string;
  customerId: string;
  customerName: string;
  phoneNumber: string;
  address: string;
  date: string; // ISO String
  stockPurchased: number; // e.g. 150 units/coconuts
  itemRate: number; // e.g. $2.50 each
  purchaseAmount: number; // stockPurchased * itemRate
  paymentAmount: number; // cash/transfer paid
  oldBalance: number;
  newBalance: number;
  productName?: string;
  notes?: string;
}

