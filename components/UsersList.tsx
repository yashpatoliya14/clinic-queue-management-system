interface User {
    name: string;
    email: string;
    role: string;
    phoneNo: string;
}

const columnName = [
    "Name",
    "Email",
    "Role",
    "Phone Number"
];

export default function UsersList({users}: {users: User[]}) {
    if (!users || users.length === 0) {
        return (
            <div className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10 shadow-xl w-full">
               <h2 className="text-xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Current Users Directory</h2>
               <div className="text-center py-16">
                    <p className="text-sm text-gray-400">No users found in the system yet.</p>
               </div>
            </div>
        )
    }

    return (
        <div className="bg-white/5 rounded-2xl p-6 ring-1 ring-white/10 shadow-xl w-full">
            <h2 className="text-xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Current Users Directory</h2>
            
            <div className="overflow-x-auto ring-1 ring-white/5 rounded-xl bg-black/10">
                <table className="min-w-full divide-y divide-white/10">
                    <thead className="bg-white/5">
                        <tr>
                            {columnName.map((column) => (
                                <th
                                    key={column}
                                    scope="col"
                                    className="py-4 px-6 text-left text-xs font-semibold tracking-wider text-gray-400 uppercase"
                                >
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {users.map((person, idx) => (
                            <tr key={`${person.email}-${idx}`} className="hover:bg-white/5 transition-colors">
                                <td className="whitespace-nowrap px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 shrink-0 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-lg ring-1 ring-indigo-500/50">
                                            {person.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="ml-4">
                                            <div className="font-medium text-white">{person.name}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-300">
                                    {person.email}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm">
                                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset uppercase tracking-wider ${
                                        person.role.toLowerCase() === 'admin' ? 'bg-red-400/10 text-red-500 ring-red-400/20' : 
                                        person.role.toLowerCase() === 'doctor' ? 'bg-emerald-400/10 text-emerald-400 ring-emerald-400/30' : 
                                        person.role.toLowerCase() === 'patient' ? 'bg-indigo-400/10 text-indigo-400 ring-indigo-400/30' : 
                                        'bg-gray-400/10 text-gray-400 ring-gray-400/20'
                                    }`}>
                                        {person.role}
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-400 font-mono">
                                    {person.phoneNo || "N/A"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
