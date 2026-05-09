import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getLinksForUser } from "@/lib/getLinksForUser";

export async function GET() {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ links: [] }, { status: 401 });
    }
    const rawLinks = await getLinksForUser(userId);
    const links = rawLinks.map((link: any) => ({
        id: String(link.id),
        short_code: link.short_code,
        url: link.url,
        created_at: link.created_at,
    }));
    return NextResponse.json({ links });
}
