import seedData from '@/data/mockData.json';
import type { Order, Snack, Student } from '@/types';

interface MockDb {
  snacks: Snack[];
  students: Student[];
  orders: Order[];
}

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));

export const mockDb: MockDb = clone(seedData as MockDb);

export const resetMockDb = () => {
  const fresh = clone(seedData as MockDb);
  mockDb.snacks = fresh.snacks;
  mockDb.students = fresh.students;
  mockDb.orders = fresh.orders;
};