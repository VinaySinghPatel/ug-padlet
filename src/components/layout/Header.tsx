import { Bell, Search, Menu } from 'lucide-react';

interface HeaderProps {
    onMenuClick?: () => void;
    maxWidth?: string;
    showPageHeader?: boolean;
}

export function Header({ onMenuClick, maxWidth = "max-w-3xl", showPageHeader = true }: HeaderProps) {
    return (
        <div className="w-full">
            {/* Top section: Search, Notification, Profile - with white background */}
            <div
                className="w-full"
                style={{
                    background: '#FFFFFF',
                    borderBottom: '1px solid #E5E7EB',
                    boxShadow: '0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1)',
                }}
            >
                <div className={`${maxWidth} mx-auto px-4 md:px-8 py-4 transition-all duration-300`}>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onMenuClick}
                            className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search posts, people, boards..."
                                className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300"
                            />
                        </div>
                        <button className="relative p-2 rounded-full hover:bg-gray-100 text-gray-600">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-pink-500"></div>
                    </div>
                </div>
            </div>

            {/* Bottom section: Title and subtitle - no background */}
            {showPageHeader && (
                <div className={`${maxWidth} mx-auto px-4 md:px-8 py-4 transition-all duration-300`}>
                    <h1 className="text-2xl font-bold text-gray-900">Home Feed</h1>
                    <p className="text-muted-foreground text-sm">Stay updated with your classes</p>
                </div>
            )}
        </div>
    );
}
