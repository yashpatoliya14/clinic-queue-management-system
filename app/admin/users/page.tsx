"use client"
import UsersList from "@/components/UsersList";
import React, { useEffect, useState } from "react";
import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import toast from "react-hot-toast";

export default function Users() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "",
        password: "",
        phoneNo: ""
    });
    
    const token = getCookie("auth_token");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/admin/users`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            
            if (!data.error && res.ok) {
                fetchUsers();
                setForm({
                    name: "",
                    email: "",
                    role: "",
                    phoneNo: "",
                    password: ""
                });
                toast.success("User added successfully");
            } else {
                toast.error(data.error || "Failed to add user");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    }
    
    const fetchUsers = async () => {
        try {
            const res = await fetch(`${API_URL}/admin/users`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            const data = await res.json();
            setUsers(data);
        } catch(error) {
            console.error(error);
        }
    }

    useEffect(() => {
       fetchUsers();
    }, []);

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto min-h-screen">
            <div className="mb-8 pb-6 border-b border-white/10">
                <h1 className="text-3xl font-bold leading-6 text-white tracking-tight">Organization Users</h1>
                <p className="mt-2 text-sm text-gray-400">
                    Manage accounts, roles, and administrative access for doctors, receptionists, and patients.
                </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Form Section */}
                <div className="xl:col-span-1">
                    <form onSubmit={handleSubmit} className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10 shadow-xl sticky top-8">
                        <h2 className="text-xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Create New Account</h2>
                        
                        <div className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold leading-6 text-gray-300 mb-2">
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    onChange={handleChange}
                                    value={form.name}
                                    type="text"
                                    autoComplete="name"
                                    className="block w-full rounded-md bg-black/20 px-3 py-2 text-sm text-white outline-none ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-300 mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    onChange={handleChange}
                                    value={form.email}
                                    type="email"
                                    autoComplete="email"
                                    className="block w-full rounded-md bg-black/20 px-3 py-2 text-sm text-white outline-none ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold leading-6 text-gray-300 mb-2">
                                    Temporary Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    onChange={handleChange}
                                    value={form.password}
                                    type="password"
                                    autoComplete="new-password"
                                    className="block w-full rounded-md bg-black/20 px-3 py-2 text-sm text-white outline-none ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="role" className="block text-sm font-semibold leading-6 text-gray-300 mb-2">
                                    Account Role
                                </label>
                                <select 
                                    name="role" 
                                    id="role" 
                                    onChange={handleSelectChange} 
                                    value={form.role} 
                                    className="block w-full rounded-md bg-black/20 px-3 py-2 text-sm text-white outline-none ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 transition-all"
                                    required
                                >
                                    <option value="" disabled className="text-gray-500">Select a role...</option>
                                    <option value="doctor" className="bg-gray-800">Doctor</option>
                                    <option value="patient" className="bg-gray-800">Patient</option>
                                    <option value="receptionist" className="bg-gray-800">Receptionist</option>
                                </select>                
                            </div>

                            <div>
                                <label htmlFor="phoneNo" className="block text-sm font-semibold leading-6 text-gray-300 mb-2">
                                    Phone Number (Optional)
                                </label>
                                <input
                                    id="phoneNo"
                                    onChange={handleChange}
                                    value={form.phoneNo}
                                    name="phoneNo"
                                    type="tel"
                                    className="block w-full rounded-md bg-black/20 px-3 py-2 text-sm text-white outline-none ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-indigo-500 transition-all"
                                />
                            </div>
                        </div>

                        <div className="mt-8 pt-4 border-t border-white/10 flex justify-end gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className={`rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'Saving...' : 'Create Account'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* List Section */}
                <div className="xl:col-span-2">
                    <UsersList users={users}/>
                </div>
            </div>
        </div>
    );
}
