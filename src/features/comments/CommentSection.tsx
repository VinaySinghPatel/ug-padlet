import { Heart, Reply } from "lucide-react";
import { Button } from "../../components/ui/Button";

interface CommentProps {
    author: string;
    role?: string; // e.g. "TEACHER"
    content: string;
    likes?: number;
    color?: string;
}

function CommentItem({ author, role, content, color }: CommentProps) {
    return (
        <div className="flex gap-3 mb-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${color || 'bg-blue-400'}`}>
                {author.charAt(0)}
            </div>
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">{author}</span>
                    {role === 'TEACHER' && (
                        <span className="bg-indigo-100 text-indigo-700 text-[10px] px-1.5 py-0.5 rounded font-bold tracking-wide">TEACHER</span>
                    )}
                </div>
                <p className="text-sm text-gray-700 mt-0.5">{content}</p>
                <div className="flex items-center gap-4 mt-1">
                    <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-500">
                        <Heart className="w-3 h-3" /> Like
                    </button>
                    <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500">
                        <Reply className="w-3 h-3" /> Reply
                    </button>
                </div>
            </div>
        </div>
    )
}

export function CommentSection() {
    return (
        <div className="bg-gray-50/30 p-4 border-t border-gray-100">
            <div className="space-y-4 mb-4">
                <CommentItem
                    author="Teacher"
                    role="TEACHER"
                    color="bg-indigo-500"
                    content="Excellent work on visualizing fractions! This visual model is very clear."
                />
                <CommentItem
                    author="Mike T."
                    color="bg-blue-500"
                    content="This helped me understand it better too!"
                />
                <CommentItem
                    author="Sarah K."
                    color="bg-pink-500"
                    content="Great explanation!"
                />
            </div>

            <button className="text-blue-600 text-sm font-medium hover:underline mb-4 w-full text-center">
                Load More Comments (2 remaining)
            </button>

            <div className="flex gap-3 items-start mt-4 pt-4 border-t border-gray-100">
                <div className="w-8 h-8 bg-pink-500 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                    <input
                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
                        placeholder="Add a comment..."
                    />
                    <div className="flex justify-end mt-2">
                        <Button size="sm" className="bg-blue-600 h-8 text-xs">Post</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
