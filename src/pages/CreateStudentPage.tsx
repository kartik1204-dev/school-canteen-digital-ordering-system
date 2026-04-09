import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { InputField } from '@/components/common/InputField';
import { Button } from '@/components/common/Button';
import { createStudent } from '@/api/canteenApi';
import { generateReferralCode } from '@/utils/referral';
import { toast } from 'sonner';

const schema = z.object({
  name: z
    .string()
    .min(2, 'Student name must have at least 2 characters.')
    .max(40, 'Student name should stay under 40 characters.'),
});

type CreateStudentFormValues = z.infer<typeof schema>;

export default function CreateStudentPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateStudentFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '' },
  });

  const name = watch('name');
  const previewReferral = useMemo(
    () => (name ? generateReferralCode(name) : 'Generated automatically'),
    [name],
  );

  const mutation = useMutation({
    mutationFn: createStudent,
    onSuccess: (student) => {
      toast.success('Student created successfully.');
      queryClient.invalidateQueries({ queryKey: ['students'] });
      navigate(`/students/${student.id}`);
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Unable to create student.');
    },
  });

  return (
    <>
      <PageHeader
        eyebrow="New record"
        title="Create student"
        description="Add a student profile with validated inputs and an auto-generated referral code ready for the canteen workflow."
      />

      <section className="mx-auto max-w-2xl rounded-3xl border border-white/70 bg-white p-6 shadow-soft sm:p-8">
        <form className="space-y-6" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
          <InputField
            id="name"
            label="Student name"
            placeholder="Enter full name"
            error={errors.name?.message}
            {...register('name')}
          />

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Referral code preview</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{previewReferral}</p>
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Creating student...' : 'Create student'}
            </Button>
          </div>
        </form>
      </section>
    </>
  );
}
