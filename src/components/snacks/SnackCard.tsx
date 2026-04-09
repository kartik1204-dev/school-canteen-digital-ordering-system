import { ShoppingCart } from 'lucide-react';
import type { Snack } from '@/types';
import { Button } from '@/components/common/Button';
import { formatCurrency } from '@/utils/formatters';

interface SnackCardProps {
  snack: Snack;
  onOrder: (snackId: string) => void;
}

export const SnackCard = ({ snack, onOrder }: SnackCardProps) => (
  <article className="group rounded-3xl border border-white/70 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-xl">
    <div className="flex items-start justify-between gap-4">
      <div>
        <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
          {snack.category}
        </span>
        <h3 className="mt-4 text-xl font-semibold text-slate-950">{snack.name}</h3>
      </div>
      <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
        <ShoppingCart className="h-5 w-5" />
      </div>
    </div>

    <div className="mt-6 grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Price</p>
        <p className="mt-2 text-lg font-semibold text-slate-900">{formatCurrency(snack.price)}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Orders</p>
        <p className="mt-2 text-lg font-semibold text-slate-900">{snack.ordersCount}</p>
      </div>
    </div>

    <Button fullWidth className="mt-6" onClick={() => onOrder(snack.id)}>
      Order snack
    </Button>
  </article>
);