"use client"
import Navbar from "@/components/Navbar"
import { getRole } from "@/lib/cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


const navigation = [
  { name: 'Dashboard', href: '/admin', current: true },
  { name: 'Users', href: '/admin/users', current: false },
]


export default function layout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    
    useEffect(() => {
        const role = getRole();
        if(!role){
            router.replace("/login");
        } else if(role !== "admin"){
            router.replace("/");
        }
    }, [router]);
  return (
    <>
    <Navbar navigation={navigation}/>
    {children}
    </>
  )
}
