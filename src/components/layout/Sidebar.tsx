import { Link, useLocation } from 'react-router-dom';
import { Home, Layout, Users, Folder, Award } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

const NAV_ITEMS = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Layout, label: 'Boards', href: '/boards' },
    { icon: Users, label: 'Community', href: '/community' },
    { icon: Folder, label: 'Portfolio', href: '/portfolio' },
    { icon: Award, label: 'Challenges', href: '/challenges' },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const location = useLocation();

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
                    onClick={onClose}
                />
            )}

            <aside
                className={cn(
                    "w-64 bg-white h-screen fixed left-0 top-0 p-4 flex flex-col justify-between z-50 transition-transform duration-300 ease-in-out md:translate-x-0",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
                style={{
                    borderRight: '1px solid #E5E7EB',
                    boxShadow: '0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1)'
                }}
            >
                <div>
                    <div className="flex items-center gap-3 mb-8 px-2">
                        <div className="w-10 h-10 bg-[#4F46E5] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                            LP
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg leading-tight text-gray-900">Learning</span>
                            <span className="text-xs text-gray-500 font-medium">Platform</span>
                        </div>
                    </div>

                    <Button className="w-full mb-6 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-medium py-6 rounded-xl shadow-sm">
                        + Create Post
                    </Button>

                    <nav className="space-y-1">
                        {NAV_ITEMS.map((item) => {
                            const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.label}
                                    to={item.href}
                                    className={cn(
                                        "relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium",
                                        isActive
                                            ? "bg-[#EEF2FF] text-[#4F46E5]"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-[#4F46E5]" : "text-gray-500 group-hover:text-gray-900")} />
                                    <span>{item.label}</span>
                                    {isActive && (
                                        <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-[#4F46E5]" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="px-2">
                    <UserProfile />
                </div>
            </aside>
        </>
    );
}

function UserProfile() {
    return (
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
            <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center text-white">
                SK
            </div>
            <div>
                <p className="text-sm font-medium">Sarah K.</p>
                <p className="text-xs text-muted-foreground">Level 5 Student</p>
            </div>
        </div>
    )
}
