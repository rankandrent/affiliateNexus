import { MetadataRoute } from 'next';
import dbConnect from '@/lib/db';
import Post from '@/models/Post';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    await dbConnect();

    // Fetch all published posts
    const posts = await Post.find({ status: 'published' })
        .select('slug updatedAt createdAt')
        .lean();

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || 'http://localhost:3000';

    // Blog post routes
    const blogEntries = posts.map((post: any) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt || post.createdAt || new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Static routes
    const routes = [
        '',
        '/author/Sharon%20Advik', // Main author
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1.0 : 0.8,
    }));

    return [...routes, ...blogEntries];
}
