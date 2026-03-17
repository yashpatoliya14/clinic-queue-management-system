"use client"

import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Report {
    id: number;
    diagnosis: string;
    testRecommended: string;
    remarks: string;
    createdAt: string;
    appointmentId: number;
    appointment: {
        id: number;
        appointmentDate: string;
        doctor: {
            name: string;
        };
    };
}

export default function MyReports() {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchReports = async () => {
        setLoading(true);
        try {
            const token = getCookie("auth_token");
            const res = await fetch(`${API_URL}/reports/my`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            });
            const data = await res.json();
            
            if(!data.error && res.ok){
                const fetchedData = Array.isArray(data) ? data : (data.reports || []);
                console.log(fetchedData);
                setReports(fetchedData);
            } else {
                toast.error(data.error || "Failed to fetch reports");
            }
        } catch (error) {
            toast.error("An error occurred while fetching reports");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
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
                    <h1 className="text-3xl font-bold leading-6 text-white tracking-tight">My Medical Reports</h1>
                    <p className="mt-2 text-sm text-gray-400">
                        View clinical reports, diagnoses, and recommended tests from your visits.
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                </div>
            ) : reports.length === 0 ? (
                <div className="text-center py-12 rounded-lg bg-gray-800 px-4 shadow sm:p-6">
                    <h3 className="text-sm font-semibold text-white">No reports found</h3>
                    <p className="mt-1 text-sm text-gray-400">You do not have any clinical reports on file yet.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {reports.map((report) => (
                        <div key={report.id} className="overflow-hidden rounded-lg bg-gray-800 shadow">
                            <div className="border-b border-gray-700 bg-gray-800/50 px-4 py-4 sm:px-6">
                                <h3 className="text-base font-semibold leading-6 text-white">
                                    Appointment #{report.appointmentId}
                                </h3>
                            </div>
                            
                            <div className="px-4 py-5 sm:p-6">
                                <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-400">Diagnosis</dt>
                                        <dd className="mt-1 text-sm text-white">{report.diagnosis || "N/A"}</dd>
                                    </div>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-400">Recommended Tests</dt>
                                        <dd className="mt-1 text-sm text-white">{report.testRecommended || "None"}</dd>
                                    </div>
                                    {report.remarks && (
                                        <div className="sm:col-span-2">
                                            <dt className="text-sm font-medium text-gray-400">Remarks</dt>
                                            <dd className="mt-1 text-sm text-white italic">"{report.remarks}"</dd>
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
