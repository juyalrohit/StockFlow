export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export const ORDER_STATUSES = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
};

export const ORDER_STATUS_CONFIG = {
  PENDING: { label: 'Pending', color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
  CONFIRMED: { label: 'Confirmed', color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' },
  SHIPPED: { label: 'Shipped', color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20' },
  DELIVERED: { label: 'Delivered', color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
  CANCELLED: { label: 'Cancelled', color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
};

export const STOCK_MOVEMENT_TYPES = {
  STOCK_IN: 'STOCK_IN',
  ORDER_PLACED: 'ORDER_PLACED',
  ORDER_CANCELLED: 'ORDER_CANCELLED',
  ADJUSTMENT: 'ADJUSTMENT',
};

export const STOCK_MOVEMENT_CONFIG = {
  STOCK_IN: { label: 'Stock In', color: 'text-green-400', bg: 'bg-green-400/10', icon: 'ArrowDownToLine' },
  ORDER_PLACED: { label: 'Order Placed', color: 'text-blue-400', bg: 'bg-blue-400/10', icon: 'ShoppingCart' },
  ORDER_CANCELLED: { label: 'Order Cancelled', color: 'text-orange-400', bg: 'bg-orange-400/10', icon: 'RotateCcw' },
  ADJUSTMENT: { label: 'Adjustment', color: 'text-purple-400', bg: 'bg-purple-400/10', icon: 'SlidersHorizontal' },
};

export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Food & Beverages',
  'Home & Garden',
  'Sports & Outdoors',
  'Books & Media',
  'Health & Beauty',
  'Automotive',
  'Office Supplies',
  'Toys & Games',
  'Other',
];

export const ITEMS_PER_PAGE = 10;

export const SIDEBAR_LINKS = [
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/products', label: 'Products', icon: 'Package' },
  { href: '/orders', label: 'Orders', icon: 'ShoppingCart' },
  { href: '/stock', label: 'Stock', icon: 'Warehouse' },
  { href: '/history', label: 'Stock History', icon: 'History' },
  { href: '/settings/profile', label: 'Settings', icon: 'Settings' },
];
