"use client"
import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface QueueEntry {
    id: number;
    appointmentId: number;
    clinicId: number;
    createdAt: string;
    queueDate: string;
    status: string;
    tokenNumber: number;
    appointment: {
        id: number;
        appointmentDate: string;
        timeSlot: string;
        status: string;
        patientId: number;
        patient: {
            name: string;
            phone?: string;
            phoneNo?: string;
        };
    }
}

export default function ReceptionistPage() {
    const [appointments, setAppointments] = useState<QueueEntry[]>([]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(true);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const token = getCookie("auth_token");
            const res = await fetch(`${API_URL}/queue?date=${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            });
            const data = await res.json();
            console.log(data);
            if(!data.error && res.ok){
                // Flexible mapping depending on how your API responds (array vs object with property)
                setAppointments(data.appointments || data);
            }else{
                toast.error(data.error || "Failed to fetch appointments");
            }
        } catch (error) {
            toast.error("An error occurred while fetching");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, [date]);

    const handleAction = async (id: number, action: string) => {
        const token = getCookie("auth_token");
        const res = await fetch(`${API_URL}/queue/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ status: action }),
        });
        const data = await res.json();
        if(!data.error && res.ok){
            toast.success(`Patient marked as ${action.replace('_', ' ')}`);
            fetchAppointments();
        }else{
            toast.error(data.error || "Failed to perform action");
        }
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">
            <div className="sm:flex sm:items-center justify-between">
                <div className="sm:flex-auto">
                    <h1 className="text-2xl font-semibold leading-6 text-white">Receptionist Dashboard</h1>
                    <p className="mt-2 text-sm text-gray-400">
                        Manage the clinic queue for a specific date. You can start, skip, or complete appointments.
                    </p>
                </div>
                <div className="mt-4 sm:ml-16 sm:mt-0 flex items-center space-x-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-indigo-400 group-hover:text-indigo-300 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <input 
                            type="date" 
                            onChange={(e) => setDate(e.target.value)} 
                            value={date}
                            className="block rounded-xl bg-gradient-to-br from-white/10 to-white/5 pl-10 pr-4 py-2.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 shadow-lg backdrop-blur-md hover:bg-white/10 focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all cursor-pointer outline-none [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                        />
                    </div>
                    <button
                        onClick={fetchAppointments}
                        type="button"
                        className="block rounded-md bg-indigo-500 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                        Refresh
                    </button>
                </div>
            </div>
            
            <div className="mt-8 flow-root">
                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                        <div className="overflow-hidden shadow ring-1 ring-white/10 sm:rounded-lg">
                            <table className="min-w-full divide-y divide-white/5">
                                <thead className="bg-white/5">
                                    <tr>
                                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-white sm:pl-6">Token</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Patient Name</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Contact</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Time Slot</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Queue Status</th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6 text-right text-sm font-semibold text-white">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 bg-transparent">
                                    {loading ? (
                                        <tr>
                                            <td colSpan={6} className="py-8 text-center text-sm text-gray-400">Loading appointments...</td>
                                        </tr>
                                    ) : appointments.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="py-8 text-center text-sm text-gray-400">No appointments found for {date}.</td>
                                        </tr>
                                    ) : appointments.map((entry) => (
                                        <tr key={entry.id}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">
                                                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                                                    #{entry.tokenNumber}
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                                {entry.appointment?.patient?.name || "Unknown"}
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                                {entry.appointment?.patient?.phone || entry.appointment?.patient?.phoneNo || "-"}
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                                {entry.appointment?.timeSlot}
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                                <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                                                    entry.status.toLowerCase() === 'waiting' ? 'bg-yellow-400/10 text-yellow-500 ring-yellow-400/20' : 
                                                    entry.status.toLowerCase() === 'in_progress' ? 'bg-blue-400/10 text-blue-400 ring-blue-400/30' : 
                                                    entry.status.toLowerCase() === 'done' ? 'bg-green-400/10 text-green-400 ring-green-400/20' : 
                                                    'bg-gray-400/10 text-gray-400 ring-gray-400/20'
                                                }`}>
                                                    {entry.status.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6 space-x-2">
                                                {entry.status === "waiting" && (
                                                    <>
                                                        <button 
                                                            onClick={() => handleAction(entry.id, "in-progress")}
                                                            className="text-blue-400 hover:text-blue-300 bg-blue-400/10 px-3 py-1.5 rounded-md transition-colors"
                                                        >
                                                            In Progress
                                                        </button>
                                                        <button 
                                                            onClick={() => handleAction(entry.id, "skipped")}
                                                            className="text-gray-400 hover:text-gray-300 bg-gray-400/10 px-3 py-1.5 rounded-md transition-colors"
                                                        >
                                                            Skip
                                                        </button>
                                                    </>
                                                )}
                                                {entry.status === "in_progress" && (
                                                    <button 
                                                        onClick={() => handleAction(entry.id, "done")}
                                                        className="text-green-400 hover:text-green-300 bg-green-400/10 px-3 py-1.5 rounded-md transition-colors"
                                                    >
                                                        Done
                                                    </button>
                                                )}
                                                {entry.status !== "waiting" && entry.status !== "in_progress" && (
                                                    <span className="text-gray-500">-</span>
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
        </div>
    );
}