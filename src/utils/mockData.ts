import { Customer, Transaction } from '../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Alan Mercer',
    phoneNumber: '+1 (555) 019-2831',
    address: '742 Evergreen Terrace, Springfield',
    balanceAmount: 450,
    lastPurchased: '2026-05-20T10:30:00Z'
  },
  {
    id: 'cust-2',
    name: 'Beatrice Vance',
    phoneNumber: '+1 (555) 014-9922',
    address: '128 Palm Breeze Way, Miami, FL',
    balanceAmount: 1200,
    lastPurchased: '2026-05-22T14:15:00Z'
  },
  {
    id: 'cust-3',
    name: 'Clara Sterling',
    phoneNumber: '+61 2 9382 0192',
    address: '45 Bondi Beach Rd, Sydney, NSW',
    balanceAmount: 0,
    lastPurchased: '2026-05-18T09:00:00Z'
  },
  {
    id: 'cust-4',
    name: 'David Kim',
    phoneNumber: '+1 (555) 017-8833',
    address: '505 Maple Street, Seattle, WA',
    balanceAmount: 750,
    lastPurchased: '2026-05-19T11:45:00Z'
  },
  {
    id: 'cust-5',
    name: 'Elena Rostova',
    phoneNumber: '+44 20 7946 0958',
    address: '22 Baker St, London, UK',
    balanceAmount: 2870,
    lastPurchased: '2026-05-21T16:20:00Z'
  },
  {
    id: 'cust-6',
    name: 'Frank Chen',
    phoneNumber: '+65 6789 0123',
    address: '88 Orchard Road, Singapore',
    balanceAmount: 150,
    lastPurchased: '2026-05-23T08:00:00Z'
  },
  {
    id: 'cust-7',
    name: 'George Miller',
    phoneNumber: '+1 (555) 015-4433',
    address: '1001 Desert Oasis Blvd, Las Vegas, NV',
    balanceAmount: 3400,
    lastPurchased: '2026-05-15T15:10:00Z'
  },
  {
    id: 'cust-8',
    name: 'Hannah Abbott',
    phoneNumber: '+1 (555) 012-3456',
    address: '44 Coastal Crest, San Diego, CA',
    balanceAmount: 90,
    lastPurchased: '2026-05-17T12:00:00Z'
  },
  {
    id: 'cust-9',
    name: 'Ian Wright',
    phoneNumber: '+44 161 496 0382',
    address: '12 Old Trafford Dr, Manchester, UK',
    balanceAmount: 0,
    lastPurchased: '2026-05-10T14:00:00Z'
  },
  {
    id: 'cust-10',
    name: 'Julia Roberts',
    phoneNumber: '+1 (555) 019-8765',
    address: '90210 Sunset Blvd, Beverly Hills, CA',
    balanceAmount: 5600,
    lastPurchased: '2026-05-22T17:35:00Z'
  },
  {
    id: 'cust-11',
    name: 'Kevin Malone',
    phoneNumber: '+1 (555) 016-5544',
    address: '1725 Slough Avenue, Scranton, PA',
    balanceAmount: 420,
    lastPurchased: '2026-05-21T10:00:00Z'
  },
  {
    id: 'cust-12',
    name: 'Laura Croft',
    phoneNumber: '+44 115 496 0122',
    address: 'Croft Manor, Surrey, UK',
    balanceAmount: 8500,
    lastPurchased: '2026-05-23T11:30:00Z'
  },
  {
    id: 'cust-13',
    name: 'Marcus Aurelius',
    phoneNumber: '+39 06 123456',
    address: '1 Via Appia Antica, Rome, Italy',
    balanceAmount: 0,
    lastPurchased: '2026-05-02T10:15:00Z'
  },
  {
    id: 'cust-14',
    name: 'Nina Simone',
    phoneNumber: '+1 (555) 018-3344',
    address: '345 Jazz Street, New Orleans, LA',
    balanceAmount: 180,
    lastPurchased: '2026-05-14T13:40:00Z'
  },
  {
    id: 'cust-15',
    name: 'Oscar Martinez',
    phoneNumber: '+1 (555) 011-2233',
    address: '456 Business Lane, Philadelphia, PA',
    balanceAmount: 1100,
    lastPurchased: '2026-05-20T08:50:00Z'
  },
  {
    id: 'cust-16',
    name: 'Penelope Cruz',
    phoneNumber: '+34 91 123 4567',
    address: '12 Gran Via, Madrid, Spain',
    balanceAmount: 2500,
    lastPurchased: '2026-05-19T14:22:00Z'
  },
  {
    id: 'cust-17',
    name: 'Quentin Tarantino',
    phoneNumber: '+1 (555) 013-1122',
    address: '777 Pulp Fiction Way, Los Angeles, CA',
    balanceAmount: 0,
    lastPurchased: '2026-05-12T16:15:00Z'
  },
  {
    id: 'cust-18',
    name: 'Rachel Green',
    phoneNumber: '+1 (555) 014-4455',
    address: '45 Central Perk St, New York, NY',
    balanceAmount: 630,
    lastPurchased: '2026-05-22T11:10:00Z'
  },
  {
    id: 'cust-19',
    name: 'Samuel Jackson',
    phoneNumber: '+1 (555) 015-8899',
    address: '21 Fury Shield Ave, Chicago, IL',
    balanceAmount: 1900,
    lastPurchased: '2026-05-21T09:45:00Z'
  },
  {
    id: 'cust-20',
    name: 'Tina Fey',
    phoneNumber: '+1 (555) 016-6677',
    address: '30 Rockefeller Plaza, New York, NY',
    balanceAmount: 120,
    lastPurchased: '2026-05-23T06:15:00Z'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = INITIAL_CUSTOMERS.map((cust, idx) => {
  // Let's create realistic corresponding transaction entries representing their last purchased state
  const mockRates = [3.5, 4.0, 3.2, 5.0];
  const rate = mockRates[idx % 4];
  const stock = (idx + 1) * 25 + 50; // Some nice range
  const total = stock * rate;
  const pay = cust.balanceAmount > 0 ? Math.max(0, total - cust.balanceAmount) : total;
  const oldBal = cust.balanceAmount + pay - total;

  const productsList = ['Raw Coconut', 'Dry Coconut', 'Husk'];
  const productNameSelected = productsList[idx % 3];

  return {
    id: `tx-${idx + 1}`,
    customerId: cust.id,
    customerName: cust.name,
    phoneNumber: cust.phoneNumber,
    address: cust.address,
    date: cust.lastPurchased,
    stockPurchased: stock,
    itemRate: rate,
    purchaseAmount: total,
    paymentAmount: pay,
    oldBalance: oldBal,
    newBalance: cust.balanceAmount,
    productName: productNameSelected,
    notes: `Seeded bulk purchase of Premium ${productNameSelected}.`
  };
});

export const getStoredData = (): { customers: Customer[]; transactions: Transaction[] } => {
  if (typeof window === 'undefined') {
    return { customers: INITIAL_CUSTOMERS, transactions: INITIAL_TRANSACTIONS };
  }
  
  const savedCustomers = localStorage.getItem('coconuthub_customers');
  const savedTransactions = localStorage.getItem('coconuthub_transactions');

  let customers = INITIAL_CUSTOMERS;
  let transactions = INITIAL_TRANSACTIONS;

  if (savedCustomers) {
    try {
      customers = JSON.parse(savedCustomers);
    } catch (e) {
      console.error('Error parsing stored customers', e);
    }
  } else {
    localStorage.setItem('coconuthub_customers', JSON.stringify(INITIAL_CUSTOMERS));
  }

  if (savedTransactions) {
    try {
      transactions = JSON.parse(savedTransactions);
    } catch (e) {
      console.error('Error parsing stored transactions', e);
    }
  } else {
    localStorage.setItem('coconuthub_transactions', JSON.stringify(INITIAL_TRANSACTIONS));
  }

  return { customers, transactions };
};

export const saveCustomersToStorage = (customers: Customer[]) => {
  localStorage.setItem('coconuthub_customers', JSON.stringify(customers));
};

export const saveTransactionsToStorage = (transactions: Transaction[]) => {
  localStorage.setItem('coconuthub_transactions', JSON.stringify(transactions));
};
