import { useMemo } from 'react';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createOrder } from '@/api/canteenApi';
import { Button } from '@/components/common/Button';
import type { Snack, Student } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { toast } from 'sonner';

const orderSchema = z.object({
  studentId: z.string().min(1, 'Please select a student.'),
  quantity: z.coerce.number().min(1).max(5),
});

type OrderFormValues = z.infer<typeof orderSchema>;

interface OrderModalProps {
  isOpen: boolean;
  snack?: Snack;
  students: Student[];
  onClose: () => void;
  defaultStudentId?: string;
}

export const OrderModal = ({ isOpen, snack, students, onClose, defaultStudentId }: OrderModalProps) => {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      studentId: defaultStudentId ?? '',
      quantity: 1,
    },
  });

  const quantity = watch('quantity') || 1;
  const total = useMemo(() => (snack ? snack.price * quantity : 0), [quantity, snack]);

  const mutation = useMutation({
    mutationFn: (values: OrderFormValues) => createOrder({ ...values, snackId: snack!.id }),
    onSuccess: () => {
      toast.success('Order placed successfully.');
      queryClient.invalidateQueries({ queryKey: ['snacks'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['students', defaultStudentId] });
      reset({ studentId: defaultStudentId ?? '', quantity: 1 });
      onClose();
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to place order.');
    },
  });

  if (!isOpen || !snack) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-slate-950/50 p-4 backdrop-blur-sm sm:items-center sm:justify-center">
      <div className="w-full max-w-lg rounded-[28px] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Place order</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">{snack.name}</h2>
            <p className="mt-2 text-sm text-slate-600">
              Create a snack order for a student and record the payable amount instantly.
            </p>
          </div>
          <button
            aria-label="Close order modal"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Student</label>
            <select
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
              {...register('studentId')}
            >
              <option value="">Select a student</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name} ({student.referralCode})
                </option>
              ))}
            </select>
            {errors.studentId ? <p className="text-sm text-rose-600">{errors.studentId.message}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Quantity</label>
            <select
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
              {...register('quantity')}
            >
              {[1, 2, 3, 4, 5].map((qty) => (
                <option key={qty} value={qty}>
                  {qty}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Unit price</span>
              <span>{formatCurrency(snack.price)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-base font-semibold text-slate-950">
              <span>Payable amount</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Placing order...' : 'Submit order'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};