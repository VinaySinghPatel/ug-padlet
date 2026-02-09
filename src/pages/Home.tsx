import { PostCard } from '../features/posts/PostCard';

const MOCK_POSTS = [
    {
        id: 1,
        author: { name: "Emma L.", avatar: "EL", color: "bg-emerald-500" },
        category: "Math Class",
        context: "Math Class - Week 5",
        timestamp: "2 hours ago",
        title: "Fraction Practice Solution",
        content: "Today I solved the fraction problems using visual models. It really helped me understand how to split the quantities evenly.",
        image: "https://images.unsplash.com/photo-1509228800827-29624f2b16ed?q=80&w=2662&auto=format&fit=crop",
        views: 23,
        comments: 5,
        rewards: 2
    },
    {
        id: 2,
        author: { name: "Mike T.", avatar: "MT", color: "bg-blue-500" },
        category: "Science Project",
        context: "Science Project",
        timestamp: "4 hours ago",
        title: "Photosynthesis Diagram",
        content: "Here's my diagram showing how plants make their food from sunlight. Does anyone have feedback on the labels?",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb7d5c73?q=80&w=2574&auto=format&fit=crop", // Leaf image
        views: 45,
        comments: 8,
        rewards: 5,
        highlighted: true
    },
    {
        id: 3,
        author: { name: "Sarah K.", avatar: "SK", color: "bg-pink-500" },
        category: "Reading Responses",
        context: "Reading Responses",
        timestamp: "5 hours ago",
        title: "My Reflection on Chapter 5",
        content: "Chapter 5 was really interesting because Jonas started to see colors. It made me think about how important memories are.",
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2670&auto=format&fit=crop", // Reading
        views: 67,
        comments: 12,
        rewards: 3
    },
    {
        id: 4,
        author: { name: "Alex R.", avatar: "AR", color: "bg-orange-500" },
        category: "Math Class",
        context: "Math Class - Week 5",
        timestamp: "6 hours ago",
        title: "Geometry Shapes Challenge",
        content: "I found all the triangles in this complex pattern. Can you find more?",
        image: "https://images.unsplash.com/photo-1614850523060-8da1d56e37ad?q=80&w=2670&auto=format&fit=crop",
        views: 18,
        comments: 3,
        rewards: 1
    }
];

export default function Home() {
    return (
        <div className="space-y-6">
            {MOCK_POSTS.map((post) => (
                <PostCard key={post.id} {...post} />
            ))}
        </div>
    );
}
