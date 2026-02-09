import { MessageCircle, Eye, Award, Share2, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';
import { CommentSection } from '../comments/CommentSection';
import { useState } from 'react';

interface PostProps {
    author: {
        name: string;
        avatar: string; // URL or Initials
        color?: string;
    };
    category?: string; // e.g. "Science Project", "Math Class"
    timestamp: string;
    title: string;
    content: string;
    image?: string;
    views: number;
    comments: number;
    rewards: number;
    highlighted?: boolean;
}

export function PostCard({ author, category, timestamp, title, content, image, views, comments, rewards, highlighted }: PostProps) {
    const [showComments, setShowComments] = useState(false);

    return (
        <Card className={cn("mb-6 border-none shadow-md overflow-hidden transition-shadow hover:shadow-lg", highlighted && "ring-2 ring-orange-300")}>
            {/* Category Header */}
            {category && (
                <div className="w-full h-[45px] bg-[#F9FAFB] border-b border-[#F3F4F6] pt-[15px] pl-[16px] pb-[1px] text-[#4A5565] font-[Arial] text-[12px] font-normal leading-[16px]">
                    {category}
                </div>
            )}

            <CardHeader className="flex flex-row items-start justify-between p-4 pb-2">
                <div className="flex gap-3">
                    <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-medium", author.color ? author.color : "bg-gray-400")}>
                        {author.avatar.length <= 2 ? author.avatar : <img src={author.avatar} alt={author.name} className="w-full h-full rounded-full object-cover" />}
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900">{author.name}</h4>
                        <p className="text-xs text-muted-foreground">{timestamp}</p>
                    </div>
                </div>
                {highlighted && (
                    <span className="flex items-center gap-1 bg-orange-50 text-orange-600 text-xs px-3 py-1 rounded-full font-medium border border-orange-200">
                        ⭐ Highlighted
                    </span>
                )}
            </CardHeader>

            <CardContent className="p-4 pt-2">
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{content}</p>

                {image && (
                    <div className="w-full h-[192px] rounded-[12px] border border-[#E5E7EB] bg-gradient-to-br from-[#F9FAFB] to-[#F3F4F6] overflow-hidden mb-4">
                        <img src={image} alt="Post content" className="w-full h-full object-cover" />
                    </div>
                )}
            </CardContent>

            <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-gray-100">
                <div className="flex gap-4">
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 hover:bg-gray-50 gap-2 px-2">
                        <Eye className="h-4 w-4" />
                        <span className="text-xs">{views}</span>
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-500 hover:text-blue-500 hover:bg-blue-50 gap-2 px-2"
                        onClick={() => setShowComments(!showComments)}
                    >
                        <MessageCircle className="h-4 w-4" />
                        <span className="text-xs">{comments}</span>
                        {showComments ? <ChevronUp className="h-4 w-4 ml-1" /> : <ChevronDown className="h-4 w-4 ml-1" />}
                    </Button>

                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-purple-500 hover:bg-purple-50 gap-2 px-2">
                        <Award className="h-4 w-4" />
                        <span className="text-xs">{rewards}</span>
                    </Button>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <Share2 className="h-4 w-4" />
                    </Button>
                </div>
            </CardFooter>

            {showComments && <CommentSection />}
        </Card>
    );
}
