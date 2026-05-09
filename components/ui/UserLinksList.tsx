"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

// Define a type for the link object
interface Link {
    id: string;
    short_code: string;
    url: string;
    created_at: string | Date;
}

export default function UserLinksList() {
    const { user } = useUser();
    const [links, setLinks] = useState<Link[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLinks() {
            if (!user) return;
            setLoading(true);
            const res = await fetch("/api/links");
            if (res.ok) {
                const data = await res.json();
                setLinks(data.links || []);
            }
            setLoading(false);
        }
        fetchLinks();
    }, [user]);

    if (!user) return null;

    return (
        <section className="max-w-2xl mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-4">Your Links</h2>
            {loading ? (
                <div>Loading...</div>
            ) : links.length === 0 ? (
                <div className="text-zinc-500">No links found.</div>
            ) : (
                <ul className="space-y-2">
                    {links.map((link) => (
                        <li key={link.id} className="border rounded px-4 py-2 flex flex-col md:flex-row md:items-center md:justify-between">
                            <div>
                                <span className="font-mono text-blue-600">/{link.short_code}</span>
                                <span className="ml-2 text-zinc-700 dark:text-zinc-200">{link.url}</span>
                            </div>
                            <span className="text-xs text-zinc-400 mt-1 md:mt-0">Created: {new Date(link.created_at).toLocaleString()}</span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
