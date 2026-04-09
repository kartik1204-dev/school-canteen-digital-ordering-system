export interface Snack {
  id: string;
  name: string;
  price: number;
  ordersCount: number;
  category: string;
}

export interface Order {
  id: string;
  studentId: string;
  snackId: string;
  quantity: number;
  payableAmount: number;
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  referralCode: string;
  totalSpent: number;
}

export interface StudentDetails extends Student {
  orders: Array<Order & { snackName: string }>;
}

export interface CreateStudentPayload {
  name: string;
}

export interface CreateOrderPayload {
  studentId: string;
  snackId: string;
  quantity: number;
}