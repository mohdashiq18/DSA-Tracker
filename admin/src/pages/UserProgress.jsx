import { useState, useEffect } from 'react';
import axios from 'axios';
import { PageLoader } from '../components/Loader';

const UserProgress = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = {
                    headers: { 'x-auth-token': token }
                };
                const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/user/analytics`, config);
                setUsers(res.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching user analytics:', err);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return <PageLoader />;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="flex flex-col gap-2">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">User Analytics</h1>
                <p className="text-slate-500 font-medium">Track and analyze individual learning progress across the platform.</p>
            </header>

            <div className="card-premium p-0 overflow-hidden border-none shadow-xl shadow-slate-200/50">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">User Profile</th>
                                <th className="px-8 py-5 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Total Solved</th>
                                <th className="px-8 py-5 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Easy</th>
                                <th className="px-8 py-5 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Medium</th>
                                <th className="px-8 py-5 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Tough</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 bg-white">
                            {users.map((user) => (
                                <tr key={user._id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col">
                                            <span className="text-lg font-bold text-slate-800">{user.name}</span>
                                            <span className="text-sm text-slate-400 font-medium lowercase tracking-wide">{user.email}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 font-black text-sm border border-indigo-100">
                                            {user.totalSolved}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-black border border-emerald-100">
                                            {user.easy}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-xs font-black border border-amber-100">
                                            {user.medium}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-lg text-xs font-black border border-rose-100">
                                            {user.tough}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-8 py-12 text-center text-slate-400 font-bold italic tracking-wide">
                                        No users have registered yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserProgress;
