import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { cn } from '../../lib/utils';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const isBoardPage = location.pathname.startsWith('/boards');
    const maxWidth = isBoardPage ? "max-w-5xl" : "max-w-3xl";

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
            <div className="md:ml-64 transition-all duration-300">
                {!isBoardPage && (
                    <Header
                        onMenuClick={() => setIsMobileMenuOpen(true)}
                        maxWidth={maxWidth}
                        showPageHeader={true}
                    />
                )}
                {/* Mobile Menu Trigger for Board Pages */}
                {isBoardPage && (
                    <div className="md:hidden p-4 pb-0">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                )}
                <main className="p-4 md:p-8">
                    <div className={cn(maxWidth, "mx-auto transition-all duration-300")}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
