
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

import { getLinksForUser } from "@/lib/getLinksForUser";

type Link = {
  id: number;
  user_id: string;
  short_code: string;
  url: string;
  created_at: string;
  updated_at: string;
};


export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }

  const links = await getLinksForUser(userId);

  return (
    <main>
      <h1>Dashboard</h1>
      <ul className="mt-6 space-y-2">
        {links.length === 0 ? (
          <li className="text-zinc-500">No links found.</li>
        ) : (
          links.map((link: Link) => (
            <li key={link.id} className="border rounded px-4 py-2 flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="font-mono text-blue-600">/{link.short_code}</span>
                <span className="ml-2 text-zinc-700 dark:text-zinc-200">{link.url}</span>
              </div>
              <span className="text-xs text-zinc-400 mt-1 md:mt-0">Created: {new Date(link.created_at).toLocaleString()}</span>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}
