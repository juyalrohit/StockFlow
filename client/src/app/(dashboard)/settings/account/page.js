'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Shield, LogOut } from 'lucide-react';
import { authService } from '@/services/auth.service';
import useAuthStore from '@/store/authStore';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function AccountSettingsPage() {
  const router = useRouter();
  const { logout } = useAuthStore();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm();
  const newPassword = watch('new_password');

  const onSubmit = async (data) => {
    setIsSaving(true);
    try {
      await authService.changePassword({
        current_password: data.current_password,
        new_password: data.new_password,
      });
      toast.success('Password changed successfully!');
      reset();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to change password');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader title="Account Settings" description="Security and account preferences" />

      {/* Change Password */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg bg-primary-500/15 flex items-center justify-center">
            <Shield size={15} className="text-primary-400" />
          </div>
          <h3 className="section-title">Change Password</h3>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <label className="label">Current Password</label>
            <div className="relative">
              <input
                type={showCurrent ? 'text' : 'password'}
                className={`input-field pr-10 ${errors.current_password ? 'border-red-500' : ''}`}
                placeholder="Your current password"
                {...register('current_password', { required: 'Current password is required' })}
              />
              <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200">
                {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {errors.current_password && <p className="text-xs text-red-400">{errors.current_password.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="label">New Password</label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                className={`input-field pr-10 ${errors.new_password ? 'border-red-500' : ''}`}
                placeholder="Min. 8 characters"
                {...register('new_password', {
                  required: 'New password is required',
                  minLength: { value: 8, message: 'At least 8 characters' },
                })}
              />
              <button type="button" onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200">
                {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {errors.new_password && <p className="text-xs text-red-400">{errors.new_password.message}</p>}
          </div>

          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Repeat new password"
            error={errors.confirm_password?.message}
            {...register('confirm_password', {
              required: 'Please confirm new password',
              validate: (v) => v === newPassword || 'Passwords do not match',
            })}
          />

          <div className="flex justify-end pt-1">
            <Button type="submit" isLoading={isSaving}>Update Password</Button>
          </div>
        </form>
      </div>

      {/* Danger zone */}
      <div className="card p-6 border border-red-500/20">
        <h3 className="section-title text-red-400 mb-1">Danger Zone</h3>
        <p className="text-sm text-slate-400 mb-4">Actions here may be irreversible.</p>
        <Button variant="danger" size="sm" onClick={handleLogout}>
          <LogOut size={14} /> Sign Out of All Sessions
        </Button>
      </div>
    </div>
  );
}
