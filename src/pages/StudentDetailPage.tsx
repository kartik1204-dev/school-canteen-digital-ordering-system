import { useMemo } from 'react';
import { AlertTriangle, ShoppingBag } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { LoadingCard } from '@/components/common/LoadingCard';
import { OrderModal } from '@/components/orders/OrderModal';
import { useSnacks } from '@/hooks/useSnacks';
import { useStudentDetails } from '@/hooks/useStudentDetails';
import { useStudents } from '@/hooks/useStudents';
import { useUiStore } from '@/store/uiStore';
import { formatCurrency, formatDateTime } from '@/utils/formatters';

export default function StudentDetailPage() {
  const { studentId = '' } = useParams();
  const { data: student, isLoading, isError, error } = useStudentDetails(studentId);
  const { data: snacks = [] } = useSnacks();
  const { data: students = [] } = useStudents();
  const { isOrderModalOpen, selectedSnackId, openOrderModal, closeOrderModal } = useUiStore();

  const defaultSnack = useMemo(
    () => (selectedSnackId ? snacks.find((snack) => snack.id === selectedSnackId) : snacks[0]),
    [selectedSnackId, snacks],
  );

  if (isLoading) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <LoadingCard />
        <LoadingCard />
      </div>
    );
  }

  if (isError || !student) {
    return (
      <EmptyState
        icon={AlertTriangle}
        title="Student details unavailable"
        description={(error as Error)?.message || 'The requested student record could not be found.'}
      />
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Student detail"
        title={student.name}
        description={`Referral code ${student.referralCode} - Total spent ${formatCurrency(student.totalSpent)}`}
        action={<Button onClick={() => openOrderModal(defaultSnack?.id ?? snacks[0]?.id ?? '')}>Place new order</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <section className="rounded-3xl border border-white/70 bg-white p-6 shadow-soft">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Student snapshot</p>
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm text-slate-500">Name</p>
              <p className="mt-1 text-lg font-semibold text-slate-900">{student.name}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Referral code</p>
              <p className="mt-1 text-lg font-semibold text-slate-900">{student.referralCode}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Total spent</p>
              <p className="mt-1 text-3xl font-bold text-slate-950">{formatCurrency(student.totalSpent)}</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/70 bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-brand-700">Order history</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950">Previous orders</h2>
            </div>
          </div>

          {student.orders.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                icon={ShoppingBag}
                title="No orders recorded"
                description="Place the first order for this student to populate their canteen history."
              />
            </div>
          ) : (
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Snack</th>
                      <th className="px-4 py-3 font-medium">Quantity</th>
                      <th className="px-4 py-3 font-medium">Payable amount</th>
                      <th className="px-4 py-3 font-medium">Ordered at</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {student.orders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-4 py-4 font-medium text-slate-900">{order.snackName}</td>
                        <td className="px-4 py-4 text-slate-600">{order.quantity}</td>
                        <td className="px-4 py-4 text-slate-600">{formatCurrency(order.payableAmount)}</td>
                        <td className="px-4 py-4 text-slate-500">{formatDateTime(order.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>

      <OrderModal
        isOpen={isOrderModalOpen}
        snack={defaultSnack}
        students={students}
        defaultStudentId={student.id}
        onClose={closeOrderModal}
      />
    </>
  );
}
