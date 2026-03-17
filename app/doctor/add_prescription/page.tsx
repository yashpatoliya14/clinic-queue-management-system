"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SelectPatientForPrescription() {
    const [appointmentId, setAppointmentId] = useState("");
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (appointmentId.trim()) {
            router.push(`/doctor/add_prescription/${appointmentId}`);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="w-full max-w-md bg-white/5 p-8 rounded-xl ring-1 ring-white/10 shadow-2xl">
                <h1 className="text-2xl font-bold  mb-6 text-center">Create Prescription</h1>
                <p className="text-gray-400 text-sm mb-8 text-center">
                    Enter the Appointment ID 
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="appointmentId" className="block text-sm font-medium leading-6 text-white mb-2">
                            Appointment ID
                        </label>
                        <input 
                            type="number" 
                            id="appointmentId"
                            value={appointmentId} 
                            onChange={(e) => setAppointmentId(e.target.value)} 
                            placeholder="e.g. 1024"
                            className="block w-full rounded-md bg-white/5 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500 sm:text-base border border-white/10"
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit"
                        className="w-full rounded-md bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 transition-colors"
                    >
                        Continue to Prescription Form
                    </button>
                </form>
            </div>
        </div>
    );
}
