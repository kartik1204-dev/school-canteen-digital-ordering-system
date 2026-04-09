import type { Order } from '@/types';

const STORAGE_KEY = 'school-canteen-recent-orders';

export const getRecentOrders = (): Order[] => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
};

export const saveRecentOrder = (order: Order) => {
  try {
    const current = getRecentOrders();
    const next = [order, ...current].slice(0, 10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures silently to keep UX resilient.
  }
};