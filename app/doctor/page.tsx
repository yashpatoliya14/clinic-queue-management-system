"use client";

import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface QueueEntry {
    id: number;
    tokenNumber: number;
    status: string;
    patientName: string;
    patientId: number;
    appointmentId: number;
}

export default function DoctorPage() {
    const [queue, setQueue] = useState<QueueEntry[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchQueue = async () => {
        setLoading(true);
        try {
            const token = getCookie("auth_token");
            const res = await fetch(`${API_URL}/doctor/queue`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            const data = await res.json();
            
            if (res.ok && !data.error) {
                setQueue(data);
            } else {
                toast.error(data.error || "Failed to fetch queue");
            }
        } catch (error) {
            toast.error("An error occurred while fetching the queue");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQueue();
    }, []);

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">
            <div className="sm:flex sm:items-center">
                <div className="sm:flex-auto">
                    <h1 className="text-2xl font-semibold leading-6 text-white">Today's Queue</h1>
                    
                </div>
                <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    <button
                        onClick={fetchQueue}
                        type="button"
                        className="block rounded-md bg-indigo-500 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                        Refresh Queue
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
                                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-white sm:pl-6">Token No</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Patient Name</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Status</th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 text-left text-sm font-semibold text-white sm:pr-6">Add Report</th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 text-left text-sm font-semibold text-white sm:pr-6">Add Prescription</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 bg-transparent">
                                    {loading ? (
                                        <tr>
                                            <td colSpan={4} className="py-8 text-center text-sm text-gray-400">Loading queue...</td>
                                        </tr>
                                    ) : queue.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="py-8 text-center text-sm text-gray-400">No patients in the queue for today.</td>
                                        </tr>
                                    ) : (
                                        queue.map((entry) => (
                                            <tr key={entry.id}>
                                                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">
                                                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                                                        #{entry.tokenNumber}
                                                    </div>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                                    {entry.patientName} <span className="text-gray-500 text-xs ml-1">(ID: {entry.patientId})</span>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                                                        entry.status.toLowerCase() === 'waiting' ? 'bg-yellow-400/10 text-yellow-500 ring-yellow-400/20' : 
                                                        entry.status.toLowerCase() === 'in_progress' ? 'bg-blue-400/10 text-blue-400 ring-blue-400/30' : 
                                                        entry.status.toLowerCase() === 'completed' ? 'bg-green-400/10 text-green-400 ring-green-400/20' : 
                                                        'bg-gray-400/10 text-gray-400 ring-gray-400/20'
                                                    }`}>
                                                        {entry.status.replace('_', ' ')}
                                                    </span>
                                                </td>
                                                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-left text-sm font-medium sm:pr-6">
                                                    <Link href={`/doctor/add_report/${entry.appointmentId}`} className="text-indigo-400 hover:text-indigo-300">
                                                        Add Report<span className="sr-only">, {entry.patientName}</span>
                                                    </Link>
                                                </td>
                                                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-left text-sm font-medium sm:pr-6">
                                                    <Link href={`/doctor/add_prescription/${entry.appointmentId}`} className="text-indigo-400 hover:text-indigo-300">
                                                        Add Prescription<span className="sr-only">, {entry.patientName}</span>
                                                    </Link>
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