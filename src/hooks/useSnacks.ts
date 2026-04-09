import { useQuery } from '@tanstack/react-query';
import { getSnacks } from '@/api/canteenApi';

export const useSnacks = () =>
  useQuery({
    queryKey: ['snacks'],
    queryFn: getSnacks,
  });