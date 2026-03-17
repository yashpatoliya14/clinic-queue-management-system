"use client";

import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { BellIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'
import Link from 'next/link';
import { getCookie, getUser } from '@/lib/cookie';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
export default function Navbar({navigation}: {navigation: {name: string, href: string, current: boolean}[]}){
 
  const router = useRouter();
  const pathname = usePathname();
  if(getCookie("auth_token") === null){
    router.replace("/login");
  }
  const logout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    router.replace("/login");
  };
  const [user,setUser] = useState({name: "", role: ""}); 
  
    useEffect(() => {
      console.log(getUser());
      
        setUser(getUser());
    }, []);
    

    return(
        <>
        <nav className="relative bg-gray-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex flex-1 items-center justify-start">
            <div className="flex shrink-0 items-center">
              <h1 className="text-2xl font-bold text-white">Clinic Queue</h1>
            </div>
            <div className="ml-6 flex space-x-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={classNames(
                      pathname === item.href ? 'bg-gray-950/50 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                      'rounded-md px-3 py-2 text-sm font-medium',
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0 space-x-4">
            {user && (
                <div className="flex flex-col items-end mr-4">
                    <span className="text-sm font-semibold text-white">{user.name}</span>
                    <span className="text-xs text-indigo-400 capitalize">{user.role}</span>
                </div>
            )}
            

            <button
              type="button"
              onClick={logout}
              className="relative flex items-center gap-2 rounded-md p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 focus:outline-2 focus:outline-offset-2 focus:outline-red-500 transition-colors"
              title="Logout"
            >
              <span className="text-sm font-medium hidden sm:block">Logout</span>
              <ArrowRightOnRectangleIcon aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
        </>
    )
}
