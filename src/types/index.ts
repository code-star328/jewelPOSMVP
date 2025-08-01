export type UserRole = 'admin' | 'sales' | 'repair';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sku: string;
  metal: string;
  gemstone?: string;
  weight?: number;
  size?: string;
  description: string;
  images: string[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  ringSize?: string;
  preferences: string[];
  totalSpent: number;
  lastVisit: string;
  notes: string;
}

export interface Sale {
  id: string;
  customerId?: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  date: string;
  salesPerson: string;
}

export interface SaleItem {
  productId: string;
  product: Product;
  quantity: number;
  price: number;
}

export interface RepairTicket {
  id: string;
  customerId: string;
  customer: Customer;
  itemDescription: string;
  repairType: string;
  status: 'pending' | 'in-progress' | 'completed' | 'ready-for-pickup';
  estimatedCost: number;
  actualCost?: number;
  dateReceived: string;
  estimatedCompletion?: string;
  actualCompletion?: string;
  notes: string;
  technicianId: string;
  images: string[];
}

export interface DailySales {
  date: string;
  totalSales: number;
  transactionCount: number;
  averageTicket: number;
  topProducts: Array<{ product: Product; quantity: number; revenue: number }>;
}