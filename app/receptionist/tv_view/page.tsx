"use client"
import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { useEffect, useState } from "react";

interface QueueEntry {
    id: number;
    tokenNumber: number;
    status: string;
    queueDate: string;
    appointmentId: number;
    appointment?: {
        timeSlot?: string;
        patient?: {
            name: string;
            phone?: string;
            phoneNo?: string;
        }
    }
}

export default function TvDisplayPage() {
    const [queue, setQueue] = useState<QueueEntry[]>([]);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    // Update the clock every minute
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const fetchQueue = async () => {
        try {
            const token = getCookie("auth_token");
            const res = await fetch(`${API_URL}/queue?date=${selectedDate}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            });
            const data = await res.json();
            if(!data.error && res.ok){
                setQueue(data.appointments || data);
            }
        } catch (error) {
            console.error("Error fetching queue for TV:", error);
        }
    };
    useEffect(() => {
        fetchQueue();
        const intervalId = setInterval(fetchQueue, 10000);
        return () => clearInterval(intervalId);
    }, [selectedDate]); 

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">
            <div className="sm:flex sm:items-center justify-between">
                <div className="sm:flex-auto">
                    <h1 className="text-2xl font-semibold leading-6 text-white text-center sm:text-left">
                        Clinic TV View
                    </h1>
                    <p className="mt-2 text-sm text-gray-400 text-center sm:text-left">
                        {currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })} - {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
                <div className="mt-4 sm:ml-16 sm:mt-0 flex items-center justify-center space-x-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-indigo-400 group-hover:text-indigo-300 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <input 
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="block rounded-xl bg-gradient-to-br from-white/10 to-white/5 pl-10 pr-4 py-2.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 shadow-lg backdrop-blur-md hover:bg-white/10 focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all cursor-pointer outline-none [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                        />
                    </div>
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
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Queue Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 bg-transparent">
                                    {queue.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="py-8 text-center text-sm text-gray-400">
                                                No appointments found for {selectedDate}.
                                            </td>
                                        </tr>
                                    ) : (
                                        queue.sort((a,b) => a.tokenNumber - b.tokenNumber).map((entry) => (
                                            <tr key={entry.id} className={entry.status === 'in_progress' ? 'bg-indigo-500/10' : ''}>
                                                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">
                                                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                                                        #{entry.tokenNumber}
                                                    </div>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300 font-semibold">
                                                    {entry.appointment?.patient?.name || "Unknown"}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                                    {entry.appointment?.patient?.phone || entry.appointment?.patient?.phoneNo || "-"}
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
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
