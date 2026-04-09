import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, ShoppingBag, Users } from 'lucide-react';
import { cn } from '@/utils/cn';

const links = [
  { to: '/', label: 'Snacks', icon: ShoppingBag },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/students/new', label: 'Create Student', icon: PlusCircle },
];

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 bg-hero-grid [background-size:24px_24px]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        <aside className="border-b border-slate-200/80 bg-white/90 p-4 backdrop-blur lg:w-72 lg:border-b-0 lg:border-r lg:p-6">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-950 px-4 py-4 text-white shadow-soft">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/20">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Edzy Prototype</p>
              <h2 className="text-base font-semibold">School Canteen</h2>
            </div>
          </div>

          <nav className="mt-6 grid gap-2">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-11 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                    isActive
                      ? 'bg-brand-50 text-brand-800 ring-1 ring-brand-100'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}