"use client";
import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import React, { useEffect, useState } from "react";
import { UsersIcon, CalendarDaysIcon, QueueListIcon } from "@heroicons/react/24/outline";

interface Clinic {
    id: string;
    name: string;
    code: string;
    userCount: number;
    appointmentCount: number;
    queueCount: number;
}

export default function Admin() {
    const token = getCookie("auth_token");
    const [clinic, setClinic] = useState<Clinic | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchClinics = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/admin/clinic`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            const data = await res.json();
            setClinic(data);
        } catch(e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
       fetchClinics();
    }, []);

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto min-h-screen">
            <div className="mb-8 pb-6 border-b border-white/10">
                <h1 className="text-3xl font-bold leading-6 text-white tracking-tight">Admin Dashboard</h1>
                
            </div>

            {loading ? (
                 <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                </div>
            ) : clinic ? (
                <>
                    <div className="mb-8 overflow-hidden rounded-lg bg-gray-800 px-4 py-5 shadow sm:p-6">
                        <h2 className="text-xl font-bold text-white">{clinic.name}</h2>
                        <p className="mt-1 text-sm text-gray-400 font-mono">
                            Code: {clinic.code}
                        </p>
                    </div>

                    <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                        <div className="overflow-hidden rounded-lg bg-gray-800 px-4 py-5 shadow sm:p-6">
                            <dt className="truncate text-sm font-medium text-gray-400 text-center sm:text-left">Total Users</dt>
                            <dd className="mt-1 text-3xl font-semibold tracking-tight text-white text-center sm:text-left">{clinic.userCount}</dd>
                        </div>

                        <div className="overflow-hidden rounded-lg bg-gray-800 px-4 py-5 shadow sm:p-6">
                            <dt className="truncate text-sm font-medium text-gray-400 text-center sm:text-left">Global Appointments</dt>
                            <dd className="mt-1 text-3xl font-semibold tracking-tight text-white text-center sm:text-left">{clinic.appointmentCount}</dd>
                        </div>

                        <div className="overflow-hidden rounded-lg bg-gray-800 px-4 py-5 shadow sm:p-6">
                            <dt className="truncate text-sm font-medium text-gray-400 text-center sm:text-left">Live Queue Entries</dt>
                            <dd className="mt-1 text-3xl font-semibold tracking-tight text-white text-center sm:text-left">{clinic.queueCount}</dd>
                        </div>
                    </dl>
                </>
            ) : (
                <div className="text-center py-12 rounded-lg bg-gray-800 px-4 shadow sm:p-6">
                    <p className="text-sm text-gray-400 font-medium">Failed to load clinic statistics.</p>
                </div>
            )}
        </div>
    );
}