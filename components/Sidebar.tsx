import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlayCircle, Award, LogOut, Hexagon } from 'lucide-react';

interface SidebarProps {
    onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
    const navItems = [
        { path: '/', icon: <LayoutDashboard size={20} />, label: 'Panel' },
        { path: '/replayer', icon: <PlayCircle size={20} />, label: 'Replayer' },
        { path: '/resolution', icon: <Award size={20} />, label: 'Resolución' },
    ];

    return (
        <aside className="w-20 lg:w-64 flex-none flex flex-col border-r border-border-dark bg-surface-darker z-20 transition-all duration-300">
            <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-border-dark">
                <div className="text-primary animate-pulse">
                    <Hexagon size={28} strokeWidth={2.5} />
                </div>
                <h1 className="hidden lg:block ml-3 text-lg font-bold font-display text-white tracking-tight">
                    Poker Hive
                </h1>
            </div>

            <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                                isActive
                                    ? 'bg-primary/10 text-primary font-medium border border-primary/20 shadow-[0_0_15px_rgba(0,230,191,0.1)]'
                                    : 'text-slate-400 hover:text-white hover:bg-surface-dark border border-transparent'
                            }`
                        }
                    >
                        <span className="group-hover:scale-110 transition-transform duration-200">
                            {item.icon}
                        </span>
                        <span className="hidden lg:block">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-border-dark">
                 <button 
                    onClick={onLogout}
                    className="w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-xl text-slate-500 hover:text-danger hover:bg-danger/10 transition-all duration-200"
                >
                    <LogOut size={20} />
                    <span className="hidden lg:block font-medium">Salir</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;