"use client"
import Navbar from "@/components/Navbar";
import { getRole } from "@/lib/cookie";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


export default function Home() {
  const router = useRouter();
  
  useEffect(() => {
    const role = getRole();
    if (!role) {
      router.replace("/login");
    } else if (role === "admin") {
      router.replace("/admin");
    } else if (role === "doctor") {
      router.replace("/doctor");
    } else if (role === "receptionist") {
      router.replace("/receptionist");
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
      <Navbar navigation={navigation}/>
    <div className="flex flex-col min-h-[calc(100vh-64px)] items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <ul role="list" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <li className="col-span-1 divide-y divide-gray-700 rounded-lg bg-gray-800 shadow transition hover:bg-gray-700/80">
            <Link href="/book_appointment" className="flex w-full items-center justify-between space-x-6 p-6">
              <div className="flex-1 truncate">
                <div className="flex items-center space-x-3">
                  <h3 className="truncate text-sm font-medium text-white">Book Appointment</h3>
                </div>
              </div>
            </Link>
          </li>
          
          <li className="col-span-1 divide-y divide-gray-700 rounded-lg bg-gray-800 shadow transition hover:bg-gray-700/80">
            <Link href="/my_appointments" className="flex w-full items-center justify-between space-x-6 p-6">
              <div className="flex-1 truncate">
                <div className="flex items-center space-x-3">
                  <h3 className="truncate text-sm font-medium text-white">My Appointments</h3>
                </div>
              </div>
            </Link>
          </li>

          <li className="col-span-1 divide-y divide-gray-700 rounded-lg bg-gray-800 shadow transition hover:bg-gray-700/80">
            <Link href="/my_prescriptions" className="flex w-full items-center justify-between space-x-6 p-6">
              <div className="flex-1 truncate">
                <div className="flex items-center space-x-3">
                  <h3 className="truncate text-sm font-medium text-white">My Prescriptions</h3>
                </div>
              </div>
            </Link>
          </li>

          <li className="col-span-1 divide-y divide-gray-700 rounded-lg bg-gray-800 shadow transition hover:bg-gray-700/80">
            <Link href="/my_reports" className="flex w-full items-center justify-between space-x-6 p-6">
              <div className="flex-1 truncate">
                <div className="flex items-center space-x-3">
                  <h3 className="truncate text-sm font-medium text-white">Medical Reports</h3>
                </div>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </div>
    </>
  );
}
