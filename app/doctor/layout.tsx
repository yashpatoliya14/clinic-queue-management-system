"use client"
import Navbar from "@/components/Navbar";
import { getRole } from "@/lib/cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DoctorLayout({children}: {children: React.ReactNode}){
    const router = useRouter()
    
    useEffect(() => {
        const role = getRole();
        if(!role){
            router.replace("/login");
        } else if(role !== "doctor"){
            router.replace("/");
        }
    }, [router]);

    return (
        <>
            <Navbar navigation={[
                {name: "Dashboard", href: "/doctor", current: true},
                {name: "Add Report", href: "/doctor/add_report", current: false},
                {name: "Add Prescription", href: "/doctor/add_prescription", current: false},
            ]} />
            {children}
        </>
    )
}