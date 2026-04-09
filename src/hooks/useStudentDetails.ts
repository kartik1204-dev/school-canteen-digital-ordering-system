import { useQuery } from '@tanstack/react-query';
import { getStudentById } from '@/api/canteenApi';

export const useStudentDetails = (studentId: string) =>
  useQuery({
    queryKey: ['students', studentId],
    queryFn: () => getStudentById(studentId),
    enabled: Boolean(studentId),
  });