import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from '../src/models/Post';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/allbestoflens';

// Normalizes strings for comparison (handles en-dashes, spaces, case)
const normalize = (s: string) => s.replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();

async function cleanup() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('Connected successfully.');

        const posts = await Post.find({});
        console.log(`Found ${posts.length} posts to process.`);

        let updatedCount = 0;

        for (const post of posts) {
            let content = post.content || '';
            let seoDesc = post.seo?.metaDescription || '';
            let changed = false;

            const processText = (text: string, title: string) => {
                let t = text;
                let c = false;

                // 1. Remove separators at the start (***, * * *, ---, etc.)
                const sepRegex = /^\s*([\*\-\_]\s*){3,}\s*/;
                while (sepRegex.test(t)) {
                    t = t.replace(sepRegex, '');
                    c = true;
                }

                // 2. Remove redundant header if it matches title
                const lines = t.split('\n');
                if (lines.length > 0) {
                    const firstFewLines = lines.slice(0, 5);
                    for (let i = 0; i < firstFewLines.length; i++) {
                        const line = firstFewLines[i].trim();
                        if (!line) continue;

                        // Match # Heading... or ### Heading...
                        if (line.startsWith('#')) {
                            const headerTitle = line.replace(/^#+\s*/, '').split('#')[0].trim();
                            if (normalize(headerTitle).includes(normalize(title)) || normalize(title).includes(normalize(headerTitle))) {
                                lines.splice(i, 1);
                                t = lines.join('\n').trim();
                                c = true;
                                break;
                            }
                        }
                        // Stop if we hit a non-header line that isn't empty
                        if (!line.startsWith('#')) break;
                    }
                }

                // 3. Remove inline Medium affiliate disclosures
                const discRegex = />\s*\**_Amazon Affiliate Disclosure:_?\**_?[\s\S]*?Amazon\.com\.\n*/gi;
                if (discRegex.test(t)) {
                    t = t.replace(discRegex, '');
                    c = true;
                }

                // 4. Rewrite Medium links to local /blog/ links
                const mediumLinkRegex = /https?:\/\/(www\.)?medium\.com\/(@[\w\.]+|[\w\-]+)\/([\w\-]+)(-[a-f0-9]{10,12})?(?=[ \n\)]|$)/g;
                if (mediumLinkRegex.test(t)) {
                    t = t.replace(mediumLinkRegex, (match, p1, p2, p3) => {
                        c = true;
                        // Map to local relative link, strip Medium hash suffix
                        const cleanSlug = p3.replace(/-[a-f0-9]{12}$/, '');
                        return `/blog/${cleanSlug}`;
                    });
                }

                return { t, c };
            };

            const cleanContent = processText(content, post.title);
            if (cleanContent.c) {
                content = cleanContent.t;
                changed = true;
            }

            if (seoDesc) {
                const cleanSeo = processText(seoDesc, post.title);
                if (cleanSeo.c) {
                    seoDesc = cleanSeo.t;
                    changed = true;
                }
            }

            if (changed) {
                post.content = content.trim();

                // Fallback for required metaDescription if it became empty
                if (post.seo) {
                    let finalSeoDesc = seoDesc.trim();
                    if (!finalSeoDesc) {
                        finalSeoDesc = post.seo.metaTitle || post.title;
                    }
                    post.seo.metaDescription = finalSeoDesc;
                }

                try {
                    await post.save();
                    updatedCount++;
                } catch (saveErr: any) {
                    console.error(`Failed to save post "${post.title}":`, saveErr.message);
                }
            }
        }

        console.log(`Cleanup complete. Updated ${updatedCount} posts.`);
        process.exit(0);
    } catch (error) {
        console.error('Error during cleanup:', error);
        process.exit(1);
    }
}

cleanup();
