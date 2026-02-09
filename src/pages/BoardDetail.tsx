import { ArrowLeft, MessageSquare, Eye, Heart, Folder, Users, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { cn } from '../lib/utils';

// Mock data for the specific board view (Best Math Solutions)
const BOARD_DATA = {
    id: 'math-solutions',
    title: "Best Math Solutions",
    description: "Collection of outstanding student work on algebra and geometry",
    author: { name: "Mrs. Johnson", avatar: "MJ", color: "bg-purple-500" },
    stats: { posts: 24, followers: 156 },
    tags: [{ label: "Public", icon: "globe" }, { label: "Teacher Board", type: "warning" }],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop"
};

const BOARD_POSTS = [
    {
        id: 1,
        title: "Quadratic Formula Explained",
        author: { name: "Emma L.", avatar: "bg-emerald-500" },
        timestamp: "2 days ago",
        stats: { likes: 45, comments: 12, views: 234 },
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop", // Math blackboard
        type: "Teacher Pick",
        color: "bg-indigo-600" // Badge color
    },
    {
        id: 2,
        title: "Geometry Proof Methods",
        author: { name: "Mike T.", avatar: "bg-blue-500" },
        timestamp: "3 days ago",
        stats: { likes: 32, comments: 8, views: 189 },
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop", // Math blackboard
        color: "bg-blue-600"
    },
    {
        id: 3,
        title: "Algebra Word Problems",
        author: { name: "Sarah K.", avatar: "bg-pink-500" },
        timestamp: "5 days ago",
        stats: { likes: 28, comments: 15, views: 167 },
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop", // Math blackboard
        type: "Teacher Pick",
        color: "bg-gray-600"
    },
    {
        id: 4,
        title: "Trigonometry Basics",
        author: { name: "Alex R.", avatar: "bg-orange-500" },
        timestamp: "1 week ago",
        stats: { likes: 51, comments: 19, views: 298 },
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop",
        color: "bg-indigo-600"
    },
    {
        id: 5,
        title: "Fraction Operations Guide",
        author: { name: "Jordan P.", avatar: "bg-cyan-500" },
        timestamp: "1 week ago",
        stats: { likes: 39, comments: 10, views: 221 },
        image: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=2674&auto=format&fit=crop",
        type: "Teacher Pick",
        color: "bg-green-600"
    },
    {
        id: 6,
        title: "Linear Equations Practice",
        author: { name: "Taylor M.", avatar: "bg-lime-500" },
        timestamp: "2 weeks ago",
        stats: { likes: 42, comments: 14, views: 256 },
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop",
        color: "bg-purple-600"
    }
];

export default function BoardDetail() {
    const navigate = useNavigate();
    // const { boardId } = useParams(); // internal usage mostly for now

    // In a real app, use boardId to fetch data
    // For now, we use the static mock data

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Back Navigation */}
            <Button
                variant="ghost"
                className="text-gray-500 hover:text-gray-900 gap-2 p-0 h-auto hover:bg-transparent"
                onClick={() => navigate('/boards')}
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Boards
            </Button>

            {/* Board Header Hero */}
            <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden">
                {/* Cover Image */}
                <div className="h-64 w-full relative">
                    <img
                        src={BOARD_DATA.image}
                        alt="Start Board Cover"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Header Content Overlay */}
                    <div className="absolute top-6 left-6 flex gap-3">
                        {BOARD_DATA.tags.map((tag, idx) => (
                            <span
                                key={idx}
                                className={cn(
                                    "px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2",
                                    tag.type === "warning"
                                        ? "bg-[#FFC107] text-black"
                                        : "bg-white/90 text-gray-800 backdrop-blur-sm"
                                )}
                            >
                                {tag.icon === "globe" && <GlobeIcon className="w-4 h-4" />}
                                {tag.label}
                            </span>
                        ))}
                    </div>

                    <div className="absolute bottom-8 left-8 text-white">
                        <h1 className="text-4xl font-bold mb-2">{BOARD_DATA.title}</h1>
                    </div>
                </div>

                {/* Board Info Bar */}
                <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1">
                        <p className="text-gray-600 text-lg mb-6">{BOARD_DATA.description}</p>

                        <div className="flex items-center gap-4">
                            <div className={cn("w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg", BOARD_DATA.author.color)}>
                                {BOARD_DATA.author.avatar}
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Created by</p>
                                <p className="font-bold text-gray-900">{BOARD_DATA.author.name}</p>
                            </div>

                            {/* Vertical Divider */}
                            <div className="hidden md:block w-px h-8 bg-gray-200 mx-4" />

                            <div className="flex gap-6 text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Folder className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <span className="font-bold text-gray-900">{BOARD_DATA.stats.posts}</span>
                                        <span className="text-sm ml-1 text-gray-500">Posts</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <span className="font-bold text-gray-900">{BOARD_DATA.stats.followers}</span>
                                        <span className="text-sm ml-1 text-gray-500">Followers</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 gap-2 px-6 h-12 rounded-xl">
                            <Heart className="w-5 h-5" />
                            Follow
                        </Button>
                        <Button className="bg-[#4F46E5] hover:bg-[#4338CA] gap-2 px-6 h-12 rounded-xl text-md font-medium shadow-md shadow-indigo-200">
                            <Plus className="w-5 h-5" />
                            Add Post
                        </Button>
                    </div>
                </div>
            </div>

            {/* Posts Grid */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-900">Posts in this board</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {BOARD_POSTS.map((post) => (
                        <Card key={post.id} className="overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all group cursor-pointer bg-white">
                            <div className="h-48 w-full relative overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/10" />

                                {post.type && (
                                    <div className="absolute top-3 right-3">
                                        <span className="bg-[#FFC107] text-black text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                                            <span className="text-xs">⭐</span> {post.type}
                                        </span>
                                    </div>
                                )}

                                <div className="absolute top-3 left-3">
                                    <span className="bg-[#4F46E5] text-white text-xs font-bold px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                                        ★ {Math.floor(Math.random() * 5) + 3}
                                    </span>
                                </div>
                            </div>

                            <CardContent className="p-4 pt-5">
                                <h3 className="font-bold text-lg text-gray-900 mb-4 line-clamp-1">{post.title}</h3>

                                <div className="flex items-center gap-3 mb-5">
                                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold", post.author.avatar)}>
                                        {post.author.name.charAt(0)}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-gray-700">{post.author.name}</span>
                                        <span className="text-xs text-gray-400">{post.timestamp}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-gray-400 text-xs border-t border-gray-50 pt-4">
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1 hover:text-red-500 transition-colors">
                                            <Heart className="w-3.5 h-3.5" /> {post.stats.likes}
                                        </span>
                                        <span className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                                            <MessageSquare className="w-3.5 h-3.5" /> {post.stats.comments}
                                        </span>
                                    </div>
                                    <span className="flex items-center gap-1">
                                        <Eye className="w-3.5 h-3.5" /> {post.stats.views}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Reusing icon
function GlobeIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    )
}
