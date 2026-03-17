"use client"

import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Medicine {
    name: string;
    dosage: string;
    duration: string;
}

interface Prescription {
    id: number;
    appointmentId: number;
    notes: string;
    createdAt: string;
    medicines: Medicine[];
    appointment: {
        id: number;
        appointmentDate: string;
        doctor: {
            name: string;
        };
    };
}

export default function MyPrescriptions() {
    const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPrescriptions = async () => {
        setLoading(true);
        try {
            const token = getCookie("auth_token");
            const res = await fetch(`${API_URL}/prescriptions/my`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            });
            const data = await res.json();
            
            if(!data.error && res.ok){
                const fetchedData = Array.isArray(data) ? data : (data.prescriptions || []);
                setPrescriptions(fetchedData);
            } else {
                toast.error(data.error || "Failed to fetch prescriptions");
            }
        } catch (error) {
            toast.error("An error occurred while fetching prescriptions");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPrescriptions();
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
                    <h1 className="text-3xl font-bold leading-6 text-white tracking-tight">My Prescriptions</h1>
                    <p className="mt-2 text-sm text-gray-400">
                        A history of all prescriptions issued by your doctors.
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                </div>
            ) : prescriptions.length === 0 ? (
                <div className="text-center py-12 rounded-lg bg-gray-800 px-4 shadow sm:p-6">
                    <h3 className="text-sm font-semibold text-white">No prescriptions found</h3>
                    <p className="mt-1 text-sm text-gray-400">You do not have any prescriptions history yet.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {prescriptions.map((prescription) => (
                        <div key={prescription.id} className="overflow-hidden rounded-lg bg-gray-800 shadow">
                            <div className="border-b border-gray-700 bg-gray-800/50 px-4 py-4 sm:px-6">
                                <h3 className="text-base font-semibold leading-6 text-white">
                                    Appointment #{prescription.appointmentId}
                                </h3>
                            </div>
                            
                            <div className="px-4 py-5 sm:p-6">
                                <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <dt className="text-sm font-medium text-gray-400">Medicines</dt>
                                        <dd className="mt-1 text-sm text-white">
                                            {(!prescription.medicines || prescription.medicines.length === 0) ? (
                                                <span className="text-gray-500">None</span>
                                            ) : (
                                                <ul role="list" className="divide-y divide-gray-700/50 border border-gray-700 rounded-md mt-2">
                                                    {prescription.medicines.map((med, idx) => (
                                                        <li key={idx} className="flex items-center justify-between py-3 pl-3 pr-4 text-sm">
                                                            <div className="flex w-0 flex-1 items-center">
                                                                <span className="truncate font-medium">{med.name}</span>
                                                            </div>
                                                            <div className="ml-4 flex shrink-0 space-x-4 text-gray-400">
                                                                <span>Dosage: {med.dosage}</span>
                                                                <span>•</span>
                                                                <span>Duration: {med.duration}</span>
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </dd>
                                    </div>
                                    {prescription.notes && (
                                        <div className="sm:col-span-2">
                                            <dt className="text-sm font-medium text-gray-400">General Notes</dt>
                                            <dd className="mt-1 text-sm text-white italic">"{prescription.notes}"</dd>
                                        </div>
                                    )}
                                </dl>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
