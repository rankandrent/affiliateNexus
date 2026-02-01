import PostEditor from "@/components/Admin/PostEditor";
import dbConnect from "@/lib/db";
import Post from "@/models/Post";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: PageProps) {
    const { id } = await params;

    await dbConnect();
    const post = await Post.findById(id).lean();

    if (!post) {
        notFound();
    }

    // Prepare data for the client component - convert _id to string for simple serialization
    const initialData = JSON.parse(JSON.stringify(post));

    return (
        <div className="py-6">
            <PostEditor initialData={initialData} id={initialData._id} />
        </div>
    );
}
