import mongoose, { Schema, Document } from 'mongoose';

export interface IAuthor extends Document {
    name: string;
    slug: string;
    image: string;
    bio: string;
    jobTitle: string;
    description: string;
    knowsAbout: string[];
    socials: {
        twitter?: string;
        linkedin?: string;
        website?: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

const AuthorSchema: Schema = new Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    image: { type: String },
    bio: { type: String },
    jobTitle: { type: String },
    description: { type: String },
    knowsAbout: [{ type: String }],
    socials: {
        twitter: { type: String },
        linkedin: { type: String },
        website: { type: String },
    }
}, { timestamps: true });

export default mongoose.models.Author || mongoose.model<IAuthor>('Author', AuthorSchema);
