import { ArrowRight, ReceiptText } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Student } from '@/types';
import { Button } from '@/components/common/Button';
import { formatCurrency } from '@/utils/formatters';

export const StudentCard = ({ student }: { student: Student }) => (
  <article className="rounded-3xl border border-white/70 bg-white p-5 shadow-soft">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-xl font-semibold text-slate-950">{student.name}</h3>
        <p className="mt-2 text-sm text-slate-500">Referral Code: {student.referralCode}</p>
      </div>
      <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
        <ReceiptText className="h-5 w-5" />
      </div>
    </div>

    <div className="mt-6 rounded-2xl bg-slate-50 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Total spent</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{formatCurrency(student.totalSpent)}</p>
    </div>

    <Link to={`/students/${student.id}`} className="mt-6 block">
      <Button variant="secondary" fullWidth>
        View details <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  </article>
);