import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAffiliateProduct {
    storeName: string;
    price: string;
    affiliateUrl: string;
    isBestValue: boolean;
}

export interface ISEO {
    metaTitle: string;
    metaDescription: string;
    focusKeyword: string;
    canonicalUrl?: string;
}

export interface IPost extends Document {
    title: string;
    slug: string;
    content: string;
    featuredImage: {
        url: string;
        alt: string;
        attribution?: {
            authorName: string;
            authorUrl: string;
        }
    };
    author: string; // "Sharon Advik"
    category: string;
    tags: string[];
    status: 'draft' | 'published';
    affiliateLinks: IAffiliateProduct[];
    seo: ISEO;
    rating: number; // 1-5
    pros: string[];
    cons: string[];
    createdAt: Date;
    updatedAt: Date;
}

const PostSchema: Schema = new Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    featuredImage: {
        url: { type: String, required: true },
        alt: { type: String, required: true },
        attribution: {
            authorName: { type: String },
            authorUrl: { type: String },
        }
    },
    author: { type: String, default: 'Sharon Advik' },
    category: { type: String, required: true },
    tags: [{ type: String }],
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    affiliateLinks: [{
        storeName: { type: String, required: true },
        price: { type: String, required: true },
        affiliateUrl: { type: String, required: true },
        isBestValue: { type: Boolean, default: false },
    }],
    seo: {
        metaTitle: { type: String, required: true },
        metaDescription: { type: String, required: true },
        focusKeyword: { type: String, required: true },
        canonicalUrl: { type: String },
    },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    pros: [{ type: String }],
    cons: [{ type: String }],
}, { timestamps: true });

// Prevent multiple model compilation
const Post: Model<IPost> = mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema);

export default Post;
