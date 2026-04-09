import { AlertTriangle, CupSoda } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { LoadingCard } from '@/components/common/LoadingCard';
import { EmptyState } from '@/components/common/EmptyState';
import { SnackCard } from '@/components/snacks/SnackCard';
import { OrderModal } from '@/components/orders/OrderModal';
import { useSnacks } from '@/hooks/useSnacks';
import { useStudents } from '@/hooks/useStudents';
import { useUiStore } from '@/store/uiStore';

export default function SnacksPage() {
  const { data: snacks = [], isLoading, isError, error } = useSnacks();
  const { data: students = [] } = useStudents();
  const { isOrderModalOpen, selectedSnackId, openOrderModal, closeOrderModal } = useUiStore();

  const selectedSnack = snacks.find((snack) => snack.id === selectedSnackId);

  return (
    <>
      <PageHeader
        eyebrow="Digital ordering"
        title="Snacks inventory"
        description="Browse available snacks, review demand, and place orders with a polished modal workflow built for quick staff operation."
      />

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <LoadingCard key={index} />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          icon={AlertTriangle}
          title="Unable to load snacks"
          description={(error as Error)?.message || 'Please refresh the page and try again.'}
        />
      ) : snacks.length === 0 ? (
        <EmptyState
          icon={CupSoda}
          title="No snacks available"
          description="Once items are added to the canteen inventory, they will appear here for ordering."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {snacks.map((snack) => (
            <SnackCard key={snack.id} snack={snack} onOrder={openOrderModal} />
          ))}
        </div>
      )}

      <OrderModal isOpen={isOrderModalOpen} snack={selectedSnack} students={students} onClose={closeOrderModal} />
    </>
  );
}