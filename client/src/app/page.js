import { redirect } from 'next/navigation';
import { user } from '@/hooks/useAuth';

export default function RootPage() {

  if(!user){
    redirect('/login');
  }

  redirect('/dashboard');
}
