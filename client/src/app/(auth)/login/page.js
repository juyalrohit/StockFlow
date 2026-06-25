'use client';
import { useEffect, useState } from 'react';
import { redirect, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Zap, Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '@/store/authStore';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function LoginPage() {
  const router = useRouter();

  const { login, initializeAuth, user, isLoading, isCheckingAuth } = useAuthStore();

  if(user){
    redirect("/dashboard");
    return;
  }

  
 const [formData, setFormData] = useState({
  email: "",
  password: "",
});




const [showPassword, setShowPassword] = useState(false);

const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.email.trim()) {
    return toast.error("Email is required");
  }

  if (!formData.password.trim()) {
    return toast.error("Password is required");
  }

  const result = await login(formData);

  if (result.success) {
    toast.success("Welcome back!");
    router.push("/dashboard");
  } else {
    toast.error(result.error || "Invalid credentials");
  }
};

  console.log("hel")

  if (isCheckingAuth && !user) {
    return <div className="card p-6 text-center text-slate-400">Checking session...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex w-12 h-12 rounded-2xl bg-primary-600 items-center justify-center mb-2">
          <Zap size={22} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-slate-100">Sign in to StockFlow</h1>
        <p className="text-slate-400 text-sm">Enter your credentials to access your account</p>
      </div>

      <div className="card p-6 space-y-5">
        <form onSubmit={handleSubmit}className="space-y-4">
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            leftIcon={Mail}
          />

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="label mb-0">Password</label>
              <span className="text-xs text-slate-500">Ask your admin for help.</span>
            </div>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                className="input-field pl-9 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full justify-center" isLoading={isLoading}>
            Sign in
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-800" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-slate-900 px-3 text-xs text-slate-500">or</span>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 text-xs text-slate-400">
          <p className="font-medium text-slate-300 mb-1">Employee access only</p>
          <p>Ask an admin to create your account.</p>
        </div>
      </div>

      <p className="text-center text-sm text-slate-400">
        No public registration is available.
      </p>
    </div>
  );
}
