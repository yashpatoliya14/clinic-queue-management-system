"use client"    
import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Appointment {
    id: string;
    appointmentDate: string;
    timeSlot: string;
    queueEntry?:{
        tokenNumber:number;
        status: string;
    }
}

export default function MyAppointments() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const token = getCookie("auth_token");
            const res = await fetch(`${API_URL}/appointments/my`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            const data = await res.json();
            
            if (!data.error && res.ok) {
                const fetchedData = Array.isArray(data) ? data : (data.appointments || []);
                setAppointments(fetchedData);
            } else {
                toast.error(data.error || "Failed to load appointments");
            }
        } catch (error) {
            toast.error("An error occurred while fetching appointments");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
       fetchAppointments();
    }, []);
    
    const formatDate = (dateString: string) => {
        if (!dateString) return "Unknown Date";
        return new Date(dateString).toLocaleDateString([], { 
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' 
        });
    };
   
    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto min-h-screen">
            <div className="sm:flex sm:items-center justify-between mb-8 pb-6 border-b border-white/10">
                <div className="sm:flex-auto">
                    <h1 className="text-3xl font-bold leading-6 text-white tracking-tight">My Appointments</h1>
                    <p className="mt-2 text-sm text-gray-400">
                        View and manage your upcoming and past clinic visits.
                    </p>
                </div>
                <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    <Link
                        href="/book_appointment"
                        className="block rounded-md bg-indigo-500 px-4 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors"
                    >
                        Book New Appointment
                    </Link>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
                </div>
            ) : appointments.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-2xl ring-1 ring-white/10 shadow-xl">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <h3 className="mt-2 text-sm font-semibold text-white">No appointments found</h3>
                    <p className="mt-1 text-sm text-gray-400">You do not have any appointments scheduled.</p>
                </div>
            ) : (
                <div className="mt-8 flow-root">
                    <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                            <div className="overflow-hidden bg-white/5 shadow-xl ring-1 ring-white/10 rounded-2xl">
                                <table className="min-w-full divide-y divide-white/10">
                                    <thead className="bg-black/20">
                                        <tr>
                                            <th scope="col" className="py-4 pl-4 pr-3 text-left text-sm font-semibold text-gray-300 sm:pl-6 uppercase tracking-wider">Date</th>
                                            <th scope="col" className="px-3 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">Time Slot</th>
                                            <th scope="col" className="px-3 py-4 text-center text-sm font-semibold text-gray-300 uppercase tracking-wider">Queue Token</th>
                                            <th scope="col" className="px-3 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 bg-transparent">
                                        {appointments.map((appointment) => (
                                            <tr key={appointment.id} className="hover:bg-white/5 transition-colors">
                                                <td className="whitespace-nowrap py-5 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">
                                                    {formatDate(appointment.appointmentDate)}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-5 text-sm text-gray-300">
                                                    <span className="flex items-center gap-2">
                                                        <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        {appointment.timeSlot}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-5 text-sm text-gray-300 text-center">
                                                    {appointment.queueEntry ? (
                                                        <span className="inline-flex items-center justify-center font-bold rounded-lg w-8 h-8 text-sm shadow-inner bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/30">
                                                            #{appointment.queueEntry.tokenNumber}
                                                        </span>
                                                    ) : (
                                                        <span className="text-gray-500 italic">Not queued</span>
                                                    )}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-5 text-sm">
                                                    {appointment.queueEntry ? (
                                                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset uppercase tracking-wider ${
                                                            appointment.queueEntry.status.toLowerCase() === 'waiting' ? 'bg-yellow-400/10 text-yellow-500 ring-yellow-400/20' : 
                                                            appointment.queueEntry.status.toLowerCase() === 'in_progress' ? 'bg-indigo-400/10 text-indigo-400 ring-indigo-400/30' : 
                                                            appointment.queueEntry.status.toLowerCase() === 'done' ? 'bg-green-400/10 text-green-400 ring-green-400/20' : 
                                                            'bg-gray-400/10 text-gray-400 ring-gray-400/20'
                                                        }`}>
                                                            {appointment.queueEntry.status.replace('_', ' ')}
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold bg-gray-400/10 text-gray-400 ring-1 ring-inset ring-gray-400/20 uppercase tracking-wider">
                                                            Scheduled
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}