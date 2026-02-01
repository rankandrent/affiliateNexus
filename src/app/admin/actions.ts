"use server";

import dbConnect from "@/lib/db";
import Post from "@/models/Post";
import Author from "@/models/Author";
import { revalidatePath } from "next/cache";

export async function savePost(formData: any, id?: string) {
    try {
        await dbConnect();

        const postData = {
            title: formData.title,
            slug: formData.slug || formData.title.toLowerCase().trim().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
            content: formData.content,
            category: formData.category || 'Tech',
            status: formData.status || 'draft',
            author: formData.author || 'Sharon Advik',
            featuredImage: formData.featuredImage || {
                url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
                alt: formData.title,
                attribution: formData.featuredImage?.attribution
            },
            seo: formData.seo || {
                metaTitle: `${formData.title} | AllBestOfLens`,
                metaDescription: formData.content.substring(0, 160),
                focusKeyword: formData.title.split(' ')[0]
            },
            rating: formData.rating || 5,
            affiliateLinks: formData.affiliateLinks || []
        };

        if (id) {
            await Post.findByIdAndUpdate(id, postData);
        } else {
            await Post.create(postData);
        }

        revalidatePath("/admin/posts");
        revalidatePath("/");
        if (postData.slug) {
            revalidatePath(`/blog/${postData.slug}`);
        }

        return { success: true };
    } catch (error: any) {
        console.error("Save Post Error:", error);
        return { success: false, error: error.message || "Failed to save post." };
    }
}

export async function deletePost(id: string) {
    await dbConnect();
    await Post.findByIdAndDelete(id);
    revalidatePath("/admin/posts");
}

export async function getAuthors() {
    await dbConnect();
    return await Author.find().sort({ createdAt: -1 }).lean();
}

export async function saveAuthor(formData: any, id?: string) {
    try {
        await dbConnect();

        const authorData = {
            name: formData.name,
            slug: formData.slug || formData.name.toLowerCase().trim().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
            image: formData.image,
            bio: formData.bio,
            jobTitle: formData.jobTitle,
            description: formData.description,
            knowsAbout: formData.knowsAbout,
            socials: formData.socials
        };

        if (id) {
            await Author.findByIdAndUpdate(id, authorData);
        } else {
            await Author.create(authorData);
        }

        revalidatePath("/admin/eeat");
        revalidatePath("/blog");
        revalidatePath("/");
        return { success: true };
    } catch (error: any) {
        console.error("Save Author Error:", error);
        return { success: false, error: error.message };
    }
}

export async function deleteAuthor(id: string) {
    try {
        await dbConnect();
        await Author.findByIdAndDelete(id);
        revalidatePath("/admin/eeat");
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function deleteAuthorById(id: string) {
    return await deleteAuthor(id);
}
