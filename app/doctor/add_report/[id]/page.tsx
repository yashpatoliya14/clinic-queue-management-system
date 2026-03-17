"use client"

import { API_URL } from "@/lib/constant";
import { getCookie } from "@/lib/cookie";
import { use } from "react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AddReport({params}: {params: Promise<{id: string}>}) {
    const {id} = use(params);
    const [report, setReport] = useState({
        diagnosis: "",
        testRecommended: "",
        remarks: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setReport({
            ...report,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const token = getCookie("auth_token");
        const res = await fetch(`${API_URL}/reports/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(report),
        });
        const data = await res.json();
        console.log(data);
        if(!data.error){
            toast.success("Report added successfully");
            
            setReport({
                diagnosis: "",
                testRecommended: "",
                remarks: "",
            });
        }else{
            toast.error(data.error);
        }
    };


    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="w-full max-w-2xl bg-white/5 p-8 rounded-xl ring-1 ring-white/10 shadow-2xl">
                <h1 className="text-2xl font-bold text-white mb-8">Add Report</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="diagnosis" className="block text-sm font-medium leading-6 text-white mb-2">
                            Diagnosis
                        </label>
                        <input 
                            type="text" 
                            name="diagnosis" 
                            id="diagnosis"
                            value={report.diagnosis} 
                            onChange={handleChange} 
                            placeholder="e.g. Viral Fever"
                            className="block w-full rounded-md bg-white/5 px-3 py-2 text-white outline outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="testRecommended" className="block text-sm font-medium leading-6 text-white mb-2">
                            Recommended Tests
                        </label>
                        <input 
                            type="text" 
                            name="testRecommended" 
                            id="testRecommended"
                            value={report.testRecommended} 
                            onChange={handleChange} 
                            placeholder="e.g. Blood Test, X-Ray"
                            className="block w-full rounded-md bg-white/5 px-3 py-2 text-white outline outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
                        />
                    </div>

                    <div>
                        <label htmlFor="remarks" className="block text-sm font-medium leading-6 text-white mb-2">
                            Remarks
                        </label>
                        <textarea 
                            name="remarks" 
                            id="remarks"
                            value={report.remarks} 
                            onChange={handleChange} 
                            placeholder="Additional instructions..."
                            rows={4}
                            className="block w-full rounded-md bg-white/5 px-3 py-2 text-white outline outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
                            required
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
                            Save Report
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}