import { apiClient } from '@/api/client';
import { mockDb } from '@/api/mockDb';
import type {
  CreateOrderPayload,
  CreateStudentPayload,
  Order,
  Snack,
  Student,
  StudentDetails,
} from '@/types';
import { generateReferralCode } from '@/utils/referral';
import { saveRecentOrder } from '@/utils/storage';

const simulateRequest = async <T,>(factory: () => T, errorRate = 0.03): Promise<T> => {
  await apiClient.get('/health').catch(() => null);

  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (Math.random() < errorRate) {
        reject(new Error('Something went wrong while processing your request.'));
        return;
      }

      resolve(factory());
    }, 450 + Math.random() * 350);
  });
};

export const getSnacks = async (): Promise<Snack[]> =>
  simulateRequest(() => [...mockDb.snacks].sort((a, b) => a.name.localeCompare(b.name)));

export const getStudents = async (): Promise<Student[]> =>
  simulateRequest(() => [...mockDb.students].sort((a, b) => a.name.localeCompare(b.name)));

export const getStudentById = async (studentId: string): Promise<StudentDetails> =>
  simulateRequest(() => {
    const student = mockDb.students.find((item) => item.id === studentId);

    if (!student) {
      throw new Error('Student not found.');
    }

    const orders = mockDb.orders
      .filter((order) => order.studentId === studentId)
      .map((order) => ({
        ...order,
        snackName: mockDb.snacks.find((snack) => snack.id === order.snackId)?.name ?? 'Unknown Snack',
      }))
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

    return { ...student, orders };
  });

export const createStudent = async (payload: CreateStudentPayload): Promise<Student> =>
  simulateRequest(() => {
    const student: Student = {
      id: `stu-${crypto.randomUUID()}`,
      name: payload.name.trim(),
      referralCode: generateReferralCode(payload.name),
      totalSpent: 0,
    };

    mockDb.students.push(student);
    return student;
  }, 0);

export const createOrder = async (payload: CreateOrderPayload): Promise<Order> =>
  simulateRequest(() => {
    const snack = mockDb.snacks.find((item) => item.id === payload.snackId);
    const student = mockDb.students.find((item) => item.id === payload.studentId);

    if (!snack || !student) {
      throw new Error('Snack or student record could not be found.');
    }

    const order: Order = {
      id: `ord-${crypto.randomUUID()}`,
      snackId: snack.id,
      studentId: student.id,
      quantity: payload.quantity,
      payableAmount: snack.price * payload.quantity,
      createdAt: new Date().toISOString(),
    };

    mockDb.orders.push(order);
    snack.ordersCount += payload.quantity;
    student.totalSpent += order.payableAmount;
    saveRecentOrder(order);

    return order;
  }, 0);