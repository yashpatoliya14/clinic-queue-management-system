"use client"

import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { use } from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface Medicine {
    name: string;
    dosage: string;
    duration: string;
}

export default function AddPrescription({params}: {params: Promise<{id: string}>}) {
    const {id} = use(params);
    const [medicines, setMedicines] = useState<Medicine[]>([
        { name: "", dosage: "", duration: "" }
    ]);
    const [notes, setNotes] = useState("");
    const router = useRouter();

    const handleMedicineChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const newMedicines = [...medicines];
        newMedicines[index] = {
            ...newMedicines[index],
            [e.target.name]: e.target.value
        };
        setMedicines(newMedicines);
    };

    const addMedicineField = () => {
        setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
    };

    const removeMedicineField = (index: number) => {
        if (medicines.length > 1) {
            const newMedicines = [...medicines];
            newMedicines.splice(index, 1);
            setMedicines(newMedicines);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const token = getCookie("auth_token");
        
        const filteredMedicines = medicines.filter(m => m.name.trim() !== "");
        if (filteredMedicines.length === 0) {
            toast.error("Please add a medicine name.");
            return;
        }

        const invalidMedicines = filteredMedicines.filter(m => !m.dosage || !m.duration || isNaN(Number(m.dosage)) || isNaN(Number(m.duration)));
        if (invalidMedicines.length > 0) {
             toast.error("Please fill in a valid numerical dosage and duration for your medicines.");
             return;
        }

        const payload = {
            medicines: filteredMedicines.map(m => ({
                name: m.name,
                dosage: `${m.dosage} mg`,
                duration: `${m.duration} days`
            })),
            notes
        };

        const res = await fetch(`${API_URL}/prescriptions/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(payload),
        });
        const data = await res.json();
        
        if(!data.error && res.ok){
            toast.success("Prescription added successfully");
            router.replace("/doctor");
        }else{
            toast.error(data.error || "Failed to add prescription");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
            <div className="w-full max-w-3xl bg-white/5 p-8 rounded-xl ring-1 ring-white/10 shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-white">Add Prescription</h1>
                    <span className="text-sm font-medium text-gray-400">Appointment #{id}</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                        <div className="border-b border-white/10 pb-2 mb-4">
                            <h2 className="text-lg font-semibold text-white">Medicines</h2>
                        </div>

                        {medicines.map((medicine, index) => (
                            <div key={index} className="flex flex-col md:flex-row gap-4 items-start p-4 bg-black/20 rounded-lg ring-1 ring-white/5 relative group">
                                <div className="flex-1 w-full">
                                    <label className="block text-xs font-medium leading-6 text-gray-400 mb-1">Medicine Name</label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        value={medicine.name} 
                                        onChange={(e) => handleMedicineChange(index, e)} 
                                        placeholder="e.g. Paracetamol"
                                        className="block w-full rounded-md bg-white/5 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                                        required={index === 0}
                                    />
                                </div>
                                <div className="flex-1 w-full md:w-1/3">
                                    <label className="block text-xs font-medium leading-6 text-gray-400 mb-1">Dosage</label>
                                    <div className="relative rounded-md shadow-sm">
                                        <input 
                                            type="number" 
                                            name="dosage" 
                                            value={medicine.dosage} 
                                            onChange={(e) => handleMedicineChange(index, e)} 
                                            placeholder="500"
                                            className="block w-full rounded-md bg-white/5 px-3 py-2 pr-10 text-white outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                                            required={index === 0}
                                            min="1"
                                        />
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                            <span className="text-gray-400 sm:text-sm">mg</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 w-full md:w-1/3">
                                    <label className="block text-xs font-medium leading-6 text-gray-400 mb-1">Duration</label>
                                    <div className="relative rounded-md shadow-sm">
                                        <input 
                                            type="number" 
                                            name="duration" 
                                            value={medicine.duration} 
                                            onChange={(e) => handleMedicineChange(index, e)} 
                                            placeholder="5"
                                            className="block w-full rounded-md bg-white/5 px-3 py-2 pr-12 text-white outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                                            required={index === 0}
                                            min="1"
                                        />
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                            <span className="text-gray-400 sm:text-sm">days</span>
                                        </div>
                                    </div>
                                </div>
                                
                                {medicines.length > 1 && (
                                    <button 
                                        type="button" 
                                        onClick={() => removeMedicineField(index)}
                                        className="text-red-400 hover:text-red-300 md:self-end md:mb-2 md:ml-2 p-2 bg-red-400/10 hover:bg-red-400/20 rounded-md transition-colors"
                                        title="Remove medicine"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <div>
                        <label htmlFor="notes" className="block text-sm font-medium leading-6 text-white mb-2">
                            General Notes
                        </label>
                        <textarea 
                            name="notes" 
                            id="notes"
                            value={notes} 
                            onChange={(e) => setNotes(e.target.value)} 
                            placeholder="e.g. Take medicines after food..."
                            rows={3}
                            className="block w-full rounded-md bg-white/5 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                    
                    <div className="pt-4 flex justify-end gap-x-4">
                        <button 
                            type="button" 
                            className="text-sm font-semibold leading-6 text-white px-4 py-2 hover:bg-white/5 rounded-md transition-colors"
                            onClick={() => window.history.back()}
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="rounded-md bg-indigo-500 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors"
                        >
                            Save Prescription
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
