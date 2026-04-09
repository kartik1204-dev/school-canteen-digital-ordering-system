import { useQuery } from '@tanstack/react-query';
import { getStudents } from '@/api/canteenApi';

export const useStudents = () =>
  useQuery({
    queryKey: ['students'],
    queryFn: getStudents,
  });