import { useContext } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Layout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    const navItems = {
        citizen: [
            { name: 'Dashboard', path: '/citizen', icon: '⊞' },
            { name: 'My Reports', path: '/citizen/reports', icon: '📋' },
            { name: 'Community Map', path: '/citizen/map', icon: '🗺️' },
            { name: 'Profile', path: '/citizen/profile', icon: '👤' },
        ],
        admin: [
            { name: 'Command Center', path: '/admin', icon: '⚡' },
            { name: 'Workers', path: '/admin/workers', icon: '👷' },
            { name: 'Settings', path: '/admin/settings', icon: '⚙️' },
        ],
        worker: [
            { name: 'My Tasks', path: '/worker', icon: '☑️' },
            { name: 'Schedule', path: '/worker/schedule', icon: '📅' },
        ]
    };

    const currentNavs = navItems[user.role] || [];

    return (
        <div className="flex h-screen bg-navy text-white font-sans overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-custom border-r border-slate-800 flex flex-col p-4 z-20 shadow-xl">
                {/* User Profile Header */}
                <div className="flex items-center gap-3 mb-8 px-2">
                    <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden border border-slate-600">
                        <img src={`https://ui-avatars.com/api/?name=${user.username}&background=0D8ABC&color=fff`} alt="Profile" />
                    </div>
                    <div>
                        <h2 className="font-bold text-sm leading-tight">{user.username}</h2>
                        <p className="text-xs text-gray-400 capitalize">{user.role}</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-2">
                    {currentNavs.map((item) => {
                        const isActive = location.pathname === item.path || (item.path !== '/citizen' && location.pathname.startsWith(item.path));
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${isActive
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                                        : 'text-gray-400 hover:text-white hover:bg-slate-800'
                                    }`}
                            >
                                <span className="text-lg">{item.icon}</span>
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-red-900/20 transition-colors"
                >
                    <span>🚪</span>
                    <span>Log Out</span>
                </button>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Header/Top Bar */}
                <header className="h-16 border-b border-slate-800 bg-navy/95 backdrop-blur flex items-center justify-between px-8 z-10 shrink-0">
                    <div className="flex items-center gap-4">
                        <h1 className="text-xl font-bold text-white">
                            {user.role === 'admin' ? 'MuniAdmin' : user.role === 'worker' ? 'Field Staff Dashboard' : 'Citizen Portal'}
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-gray-400 hover:text-white relative">
                            🔔
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        {user.role === 'citizen' && (
                            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20 transition-all">
                                New Report
                            </button>
                        )}
                    </div>
                </header>

                {/* Scrollable Content */}
                <main className="flex-1 overflow-auto bg-navy p-6 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
