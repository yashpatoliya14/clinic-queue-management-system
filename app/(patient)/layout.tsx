import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
