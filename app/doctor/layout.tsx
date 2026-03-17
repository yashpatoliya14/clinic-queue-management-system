"use client"
import Navbar from "@/components/Navbar";

export default function DoctorLayout({children}: {children: React.ReactNode}){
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