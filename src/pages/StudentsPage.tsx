import { AlertTriangle, UsersRound } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { LoadingCard } from '@/components/common/LoadingCard';
import { EmptyState } from '@/components/common/EmptyState';
import { StudentCard } from '@/components/students/StudentCard';
import { useStudents } from '@/hooks/useStudents';

export default function StudentsPage() {
  const { data: students = [], isLoading, isError, error } = useStudents();

  return (
    <>
      <PageHeader
        eyebrow="Student directory"
        title="Students and spending"
        description="Track referral codes, monitor total spend, and drill into each student's order history from a single dashboard."
      />

      {isLoading ? (
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <LoadingCard key={index} />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          icon={AlertTriangle}
          title="Unable to load students"
          description={(error as Error)?.message || 'Please try again in a moment.'}
        />
      ) : students.length === 0 ? (
        <EmptyState
          icon={UsersRound}
          title="No students yet"
          description="Add the first student record to start capturing canteen orders and spending insights."
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </>
  );
}
