"use client"
import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { use, useEffect, useState } from "react";

interface Appointment {
    id: string;
    appointmentDate: string;
    timeSlot: string;
    queueEntry:{
        tokenNumber:number;
        status: string;
    }
}

export default function AppointmentDetails({params}: {params: Promise<{id: string}>}) {
    const [appointment, setAppointment] = useState<Appointment>();
    const {id} = use(params);
    const token = getCookie("auth_token");
    const fetchAppointment = async () => {
        const res = await fetch(`${API_URL}/appointments/${id}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
        const data = await res.json();
        setAppointment(data);
    }
    useEffect(() => {
       fetchAppointment();
    }, []);
    return (
        <>
            <h1>Appointment Details</h1>
            <p>Appointment Date: {appointment?.appointmentDate}</p>
            <p>Time Slot: {appointment?.timeSlot}</p>
            <p>Token Number: {appointment?.queueEntry.tokenNumber}</p>
            <p>Status: {appointment?.queueEntry.status}</p>
        </>
    );
}