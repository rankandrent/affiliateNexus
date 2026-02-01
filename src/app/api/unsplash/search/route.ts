import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!accessKey || accessKey === 'your_access_key_here') {
        return NextResponse.json({ error: "Unsplash API key not configured. Please add UNSPLASH_ACCESS_KEY to your .env file." }, { status: 500 });
    }

    if (!query) {
        return NextResponse.json({ error: "Query parameter required" }, { status: 400 });
    }

    try {
        const response = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&client_id=${accessKey}&per_page=12`);
        if (!response.ok) {
            const error = await response.json();
            return NextResponse.json({ error: error.errors?.[0] || "Failed to fetch from Unsplash" }, { status: response.status });
        }
        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Unsplash API Error:", error);
        return NextResponse.json({ error: "Failed to fetch from Unsplash" }, { status: 500 });
    }
}
