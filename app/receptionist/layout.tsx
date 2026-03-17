"use client"
import Navbar from "@/components/Navbar";
import { getRole } from "@/lib/cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ReceptionistLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    
    useEffect(() => {
        const role = getRole();
        if(!role){
            router.replace("/login");
        } else if(role !== "receptionist"){
            router.replace("/");
        }
    }, [router]);

    const navigation = [
        {
            name: 'Manage Queue',
            href: '/receptionist',
            current: true,
        },
        {
            name: 'TV Display',
            href: '/receptionist/tv_view',
            current: false,
        }
    ]
    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <Navbar navigation={navigation} />
            {children}
        </div>
    );
}