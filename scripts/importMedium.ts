import fs from 'fs';
import path from 'path';
import { JSDOM } from 'jsdom';
import TurndownService from 'turndown';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from '../src/models/Post';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;
const MIGRATION_DIR = path.join(process.cwd(), 'archive/migration/posts');

if (!MONGODB_URI) {
    console.error("Please define the MONGODB_URI environment variable inside .env");
    process.exit(1);
}

const turndownService = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced'
});

async function dbConnect() {
    if (mongoose.connection.readyState >= 1) return;
    return mongoose.connect(MONGODB_URI!);
}

function slugify(text: string) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-');
}

async function runImporter() {
    await dbConnect();
    console.log("Connected to MongoDB...");

    if (!fs.existsSync(MIGRATION_DIR)) {
        console.error(`Migration directory not found: ${MIGRATION_DIR}`);
        process.exit(1);
    }

    const files = fs.readdirSync(MIGRATION_DIR).filter(file => file.endsWith('.html'));
    console.log(`Found ${files.length} HTML files to process.`);

    for (const file of files) {
        const filePath = path.join(MIGRATION_DIR, file);
        const htmlContent = fs.readFileSync(filePath, 'utf-8');
        const dom = new JSDOM(htmlContent);
        const document = dom.window.document;

        // Extract Title (Usually h1 or first header)
        const title = document.querySelector('h1, h2, .p-name')?.textContent || file.replace('.html', '');

        // Extract Metadata from Medium structure
        const canonicalElement = document.querySelector('footer a[href*="medium.com"]');
        const canonicalUrl = canonicalElement?.getAttribute('href') || "";

        const dateElement = document.querySelector('.dt-published');
        const publishDate = dateElement ? new Date(dateElement.getAttribute('datetime') || Date.now()) : new Date();

        // Clean up content for conversion
        // Remove headers and footers that Medium adds to the export
        const contentElement = document.querySelector('.e-content') || document.body;

        const markdown = turndownService.turndown(contentElement.innerHTML);

        const postData = {
            title,
            slug: slugify(title),
            content: markdown,
            featuredImage: {
                url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32", // Placeholder, will update with real extraction logic
                alt: title
            },
            author: "Sharon Advik",
            category: "Review",
            tags: ["Migration"],
            status: 'published',
            seo: {
                metaTitle: `${title} | AllBestOfLens`,
                metaDescription: markdown.substring(0, 155).replace(/\n/g, ' '),
                focusKeyword: title.split(' ')[0],
                canonicalUrl: canonicalUrl
            },
            rating: 5,
            pros: ["High quality performance", "Excellent build quality"],
            cons: ["Professional price point"],
            createdAt: publishDate,
            updatedAt: publishDate
        };

        try {
            await Post.findOneAndUpdate(
                { slug: postData.slug },
                postData,
                { upsert: true, new: true }
            );
            console.log(`✓ Imported: ${title}`);
        } catch (err) {
            console.error(`✕ Failed: ${title}`, err);
        }
    }

    console.log("Migration complete!");
    process.exit(0);
}

runImporter();
