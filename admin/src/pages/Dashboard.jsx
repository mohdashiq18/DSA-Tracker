import { useContext, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const { logout } = useContext(AuthContext);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const activeLink = "flex items-center gap-3 p-3.5 bg-indigo-600/10 text-indigo-400 rounded-xl transition-all duration-300 font-semibold lg:border-l-4 border-indigo-500 shadow-sm";
    const normalLink = "flex items-center gap-3 p-3.5 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition-all duration-300 font-medium group";

    return (
        <div className="h-screen bg-slate-50 flex flex-col lg:flex-row overflow-hidden">
            {/* Mobile Header */}
            <header className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between sticky top-0 z-50 shadow-lg border-b border-slate-800">
                <div className="flex items-center gap-2 text-xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <span className="text-white text-xs">A</span>
                    </div>
                    ADMIN
                </div>
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="p-2 text-slate-400 hover:text-white transition-colors"
                >
                    {isSidebarOpen ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </header>

            {/* Sidebar / Mobile Drawer */}
            <aside className={`
                fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 text-white flex flex-col shadow-2xl border-r border-slate-800 transform transition-transform duration-300 ease-in-out
                lg:static lg:translate-x-0 lg:h-full lg:flex-shrink-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-8 hidden lg:block">
                    <div className="flex items-center gap-3 text-2xl font-black tracking-tighter">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <span className="text-white text-lg font-black">A</span>
                        </div>
                        <span className="text-white">
                            ADMIN PANEL
                        </span>
                    </div>
                </div>

                <nav className="flex-1 px-6 mt-4 lg:mt-0 space-y-1.5 overflow-y-auto">
                    <NavLink
                        to="/"
                        end
                        onClick={() => setIsSidebarOpen(false)}
                        className={({ isActive }) => `nav-link-premium group ${isActive ? 'nav-link-active' : ''}`}
                    >
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="/topics"
                        onClick={() => setIsSidebarOpen(false)}
                        className={({ isActive }) => `nav-link-premium group ${isActive ? 'nav-link-active' : ''}`}
                    >
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                        <span>Manage Topics</span>
                    </NavLink>

                    <NavLink
                        to="/problems"
                        onClick={() => setIsSidebarOpen(false)}
                        className={({ isActive }) => `nav-link-premium group ${isActive ? 'nav-link-active' : ''}`}
                    >
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>Manage Problems</span>
                    </NavLink>

                    <NavLink
                        to="/users"
                        onClick={() => setIsSidebarOpen(false)}
                        className={({ isActive }) => `nav-link-premium group ${isActive ? 'nav-link-active' : ''}`}
                    >
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span>User Progress</span>
                    </NavLink>
                </nav>

                <div className="p-6 border-t border-slate-800 bg-slate-900/50">
                    <button
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 group p-3 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-xl transition-all duration-300 font-semibold"
                    >
                        <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 0 01-3 3H6a3 0 01-3-3V7a3 0 013-3h4a3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-slate-50">
                <div className="p-4 lg:p-10 max-w-7xl mx-auto min-h-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
