'use client';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';
import useAuthStore from '@/store/authStore';
import { authService } from '@/services/auth.service';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { getInitials } from '@/utils';

export default function ProfileSettingsPage() {
  const { user, updateUser } = useAuthStore();
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await authService.getMe();
        updateUser(profile);
        reset({
          name: profile?.name || '',
          email: profile?.email || '',
        });
      } catch {
        toast.error('Failed to load profile');
      }
    };

    loadProfile();
  }, [reset, updateUser]);

  const onSubmit = async (data) => {
    setIsSaving(true);
    try {
      updateUser(data);
      toast.success('Profile updated locally');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader title="Profile Settings" description="Manage your personal information" />

      <div className="card p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary-600/20 flex items-center justify-center text-2xl font-bold text-primary-400">
            {getInitials(user?.name)}
          </div>
          <div>
            <p className="font-semibold text-slate-200">{user?.name}</p>
            <p className="text-sm text-slate-400">{user?.email}</p>
            <span className="inline-block mt-1 text-xs bg-primary-500/15 text-primary-400 px-2 py-0.5 rounded-full border border-primary-500/20">
              {user?.role || 'Admin'}
            </span>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="section-title mb-5">Personal Information</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Your full name"
            error={errors.name?.message}
            {...register('name', { required: 'Name is required' })}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="you@company.com"
            error={errors.email?.message}
            hint="Changing your email will require verification"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
            })}
          />
          <div className="flex justify-end pt-2">
            <Button type="submit" isLoading={isSaving}>
              <Save size={15} /> Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
