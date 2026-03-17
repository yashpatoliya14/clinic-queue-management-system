"use client"
import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { useState } from "react";
import toast from "react-hot-toast";

export default function BookAppointment() {
    const [form, setForm] = useState({
        appointmentDate: "",
        timeSlot:""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (!form.appointmentDate || !form.timeSlot) {
            toast.error("Please fill in all fields.");
            return;
        }

        setLoading(true);
        try {
            const formattedTimeSlot = form.timeSlot;

            const res = await fetch(`${API_URL}/appointments`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${getCookie("auth_token")}`
                },
                body: JSON.stringify({
                    appointmentDate: form.appointmentDate,
                    timeSlot: formattedTimeSlot
                }),
            });
            const data = await res.json();
            
            if(!res.ok || data.error){
                toast.error(data.error || "Failed to book appointment");
            } else {
                toast.success("Appointment booked successfully!");
                setForm({
                    appointmentDate: "",
                    timeSlot:""
                });
            }
        } catch (error) {
            toast.error("An error occurred while booking.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-4xl mx-auto min-h-screen">
            <div className="mb-8 pb-6 border-b border-white/10">
                <h1 className="text-3xl font-bold leading-6 text-white tracking-tight">Book an Appointment</h1>
                <p className="mt-2 text-sm text-gray-400">
                    Select a date and available time slot to schedule your clinic visit.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white/5 rounded-2xl p-8 ring-1 ring-white/10 shadow-xl">
                <div className="space-y-8">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label htmlFor="appointmentDate" className="block text-sm font-semibold leading-6 text-white mb-2">
                                Appointment Date
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-indigo-400 group-hover:text-indigo-300 transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                        <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <input
                                    id="appointmentDate"
                                    name="appointmentDate"
                                    onChange={handleChange}
                                    value={form.appointmentDate}
                                    type="date"
                                    min={new Date().toISOString().split('T')[0]} // prevent past dates
                                    suppressHydrationWarning
                                    className="block w-full rounded-xl bg-gradient-to-br from-white/10 to-white/5 pl-10 pr-4 py-3 text-base font-semibold text-white ring-1 ring-inset ring-white/20 shadow-lg backdrop-blur-md hover:bg-white/10 focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all cursor-pointer outline-none [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="timeSlot" className="block text-sm font-semibold leading-6 text-white mb-2">
                                Time Slot
                            </label>
                            <select 
                                name="timeSlot" 
                                id="timeSlot" 
                                onChange={handleChange} 
                                value={form.timeSlot} 
                                className="block w-full rounded-md bg-black/20 px-4 py-3 text-base text-white outline-none ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
                                required
                            >
                                <option value="" disabled className="bg-gray-900 text-gray-500">Select an available time...</option>
                                <option value="09:00-10:00" className="bg-gray-800">09:00-10:00</option>
                                <option value="10:00-11:00" className="bg-gray-800">10:00-11:00</option>
                                <option value="11:00-12:00" className="bg-gray-800">11:00-12:00</option>
                                <option value="12:00-13:00" className="bg-gray-800">12:00-13:00</option>
                                <option value="13:00-14:00" className="bg-gray-800">13:00-14:00</option>
                                <option value="14:00-15:00" className="bg-gray-800">14:00-15:00</option>
                                <option value="15:00-16:00" className="bg-gray-800">15:00-16:00</option>
                                <option value="16:00-17:00" className="bg-gray-800">16:00-17:00</option>
                                <option value="17:00-18:00" className="bg-gray-800">17:00-18:00</option>
                                <option value="18:00-19:00" className="bg-gray-800">18:00-19:00</option>
                                <option value="19:00-20:00" className="bg-gray-800">19:00-20:00</option>
                                <option value="20:00-21:00" className="bg-gray-800">20:00-21:00</option>
                                <option value="21:00-22:00" className="bg-gray-800">21:00-22:00</option>
                            </select>                
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex border-t border-white/10 pt-6">
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full md:w-auto md:ml-auto rounded-md bg-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {loading ? 'Booking...' : 'Confirm Appointment'}
                    </button>
                </div>
            </form>
        </div>
    );
}
