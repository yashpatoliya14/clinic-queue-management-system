"use client"
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import { useEffect } from 'react';
import { getRole } from '@/lib/cookie';
import { useRouter } from 'next/navigation';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();

  useEffect(() => {
    const role = getRole();
    if (!role) {
      router.replace('/login');
    } else if (role !== 'patient') {
      if (role === 'admin') router.replace('/admin');
      else if (role === 'doctor') router.replace('/doctor');
      else if (role === 'receptionist') router.replace('/receptionist');
      else router.replace('/');
    }
  }, [router]);

  const navigation = [
    {
      name: 'Dashboard',
      href: '/',
      current: true,
    },
    {
      name: 'My Appointments',
      href: '/my_appointments',
      current: false,
    },
    {
      name: 'Book Appointment',
      href: '/book_appointment',
      current: false,
    },
    {
      name: 'My prescriptions',
      href: '/my_prescriptions',
      current: false,
    },
    {
      name: 'My Reports',
      href: '/my_reports',
      current: false,
    }

]

  return (
    <>
    
      <Toaster />
    <Navbar navigation={navigation}/>

      {children}
    </>
  );
}
