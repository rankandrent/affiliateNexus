import React from 'react';
import { IPost } from '@/models/Post';

interface JsonLdProps {
    post: Partial<IPost>;
    type: 'Article' | 'Product' | 'Both';
    author?: any;
}

const JsonLd: React.FC<JsonLdProps> = ({ post, type, author }) => {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const currentAuthor = author ? {
        "@type": "Person",
        "name": author.name,
        "url": `${baseUrl}/author/${author.slug}`,
        "jobTitle": author.jobTitle || "Expert Reviewer",
        "knowsAbout": author.knowsAbout || [],
        "description": author.description || author.bio
    } : {
        "@type": "Person",
        "name": post.author || "Sharon Advik",
        "url": `${baseUrl}/author/${encodeURIComponent(post.author || "Sharon Advik")}`
    };

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": post.seo?.metaTitle || post.title,
        "description": post.seo?.metaDescription,
        "image": [post.featuredImage?.url],
        "datePublished": post.createdAt,
        "dateModified": post.updatedAt,
        "author": [currentAuthor],
        "publisher": {
            "@type": "Organization",
            "name": "AllBestOfLens",
            "logo": {
                "@type": "ImageObject",
                "url": `${baseUrl}/logo.png`
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `${baseUrl}/blog/${post.slug}`
        }
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": baseUrl
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": post.category || "Blog",
                "item": `${baseUrl}/category/${post.category || 'blog'}`
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `${baseUrl}/blog/${post.slug}`
            }
        ]
    };

    const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": post.title,
        "image": post.featuredImage?.url,
        "description": post.seo?.metaDescription,
        "brand": {
            "@type": "Brand",
            "name": post.category || "Gear"
        },
        "review": {
            "@type": "Review",
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": post.rating || 5,
                "bestRating": "5"
            },
            "author": currentAuthor
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": post.rating || 5,
            "reviewCount": "1",
            "bestRating": "5"
        },
        "offers": post.affiliateLinks && post.affiliateLinks.length > 0 ? post.affiliateLinks.map(link => ({
            "@type": "Offer",
            "price": link.price.replace(/[^0-9.]/g, ''),
            "priceCurrency": "USD",
            "url": link.affiliateUrl,
            "seller": {
                "@type": "Organization",
                "name": link.storeName
            },
            "availability": "https://schema.org/InStock"
        })) : undefined
    };

    const schemas: any[] = [breadcrumbSchema];
    if (type === 'Article' || type === 'Both') schemas.push(articleSchema);
    if (type === 'Product' || type === 'Both') schemas.push(productSchema);

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
        />
    );
};

export default JsonLd;
