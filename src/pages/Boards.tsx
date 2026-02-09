import { Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const MOCK_BOARDS = [
    {
        id: 'math-solutions',
        title: "Best Math Solutions",
        description: "Collection of outstanding student work on algebra and geometry",
        author: { name: "Mrs. Johnson", avatar: "MJ", color: "bg-purple-500" },
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop",
        posts: 24,
        followers: 156,
        tags: [{ label: "Public", icon: "globe" }, { label: "Teacher", type: "warning" }]
    },
    {
        id: 'science-experiments',
        title: "My Science Experiments",
        description: "Documenting my journey through chemistry and biology projects",
        author: { name: "Emma L.", avatar: "EL", color: "bg-emerald-500" },
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2670&auto=format&fit=crop",
        posts: 12,
        followers: 45,
        tags: [{ label: "Public", icon: "globe" }]
    },
    {
        id: 'reading-resources',
        title: "Week 5 Reading Resources",
        description: "All materials and discussions for this week's literature unit",
        author: { name: "Mr. Davis", avatar: "MD", color: "bg-blue-500" },
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2428&auto=format&fit=crop",
        posts: 18,
        followers: 203,
        tags: [{ label: "Class Only", icon: "lock" }, { label: "Teacher", type: "warning" }]
    },
    {
        id: 'art-portfolio',
        title: "Creative Art Portfolio",
        description: "My favorite drawings, paintings, and digital art pieces",
        author: { name: "Sarah K.", avatar: "SK", color: "bg-pink-500" },
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2671&auto=format&fit=crop",
        posts: 31,
        followers: 89,
        tags: [{ label: "Public", icon: "globe" }]
    },
    {
        id: 'history-guide',
        title: "History Study Guide",
        description: "Important notes and resources for upcoming history exam",
        author: { name: "Mike T.", avatar: "MT", color: "bg-orange-500" },
        image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=2674&auto=format&fit=crop",
        posts: 15,
        followers: 67,
        tags: [{ label: "Public", icon: "globe" }]
    },
    {
        id: 'class-notes',
        title: "Class Notes Collection",
        description: "Organized notes from all my subjects this semester",
        author: { name: "Alex R.", avatar: "AR", color: "bg-cyan-500" },
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2573&auto=format&fit=crop",
        posts: 42,
        followers: 112,
        tags: [{ label: "Public", icon: "globe" }]
    }
];

export default function Boards() {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Boards</h1>
                    <p className="text-gray-500">Collections of organized posts and resources</p>
                </div>
                <Button className="bg-[#4F46E5] hover:bg-[#4338CA] gap-2">
                    <Plus className="w-5 h-5" />
                    Create Board
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_BOARDS.map((board) => (
                    <Card
                        key={board.id}
                        className="group overflow-hidden border-none shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer"
                        onClick={() => navigate(`/boards/${board.id}`)}
                    >
                        {/* Image Header */}
                        <div className="h-48 w-full relative overflow-hidden">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                            <img
                                src={board.image}
                                alt={board.title}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                            />
                            {/* Tags */}
                            <div className="absolute top-4 left-4 z-20 flex gap-2">
                                {board.tags.map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className={cn(
                                            "px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 backdrop-blur-md",
                                            tag.type === 'warning'
                                                ? "bg-yellow-400 text-black"
                                                : "bg-white/90 text-gray-700"
                                        )}
                                    >
                                        {tag.icon === 'globe' && <GlobeIcon className="w-3 h-3" />}
                                        {tag.icon === 'lock' && <LockIcon className="w-3 h-3" />}
                                        {tag.label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <CardContent className="p-5">
                            <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">{board.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2 min-h-[40px]">
                                {board.description}
                            </p>

                            <div className="flex items-center gap-3">
                                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold", board.author.color)}>
                                    {board.author.avatar}
                                </div>
                                <span className="text-sm font-medium text-gray-700">{board.author.name}</span>
                            </div>
                        </CardContent>

                        <CardFooter className="px-5 py-4 border-t border-gray-100 flex items-center justify-between text-gray-500 text-sm">
                            <div className="flex items-center gap-1.5">
                                <FolderIcon className="w-4 h-4" />
                                <span>{board.posts} posts</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <UsersIcon className="w-4 h-4" />
                                <span>{board.followers}</span>
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

// Simple Icons to avoid extra imports or if lucide doesn't have exactly what matches the image style
function GlobeIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    )
}

function LockIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
    )
}

function FolderIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
    )
}

function UsersIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    )
}
