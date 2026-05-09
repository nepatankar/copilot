
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { SignInButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

import UserLinksList from "@/components/ui/UserLinksList";


export default async function HomePage() {
  const { userId } = await auth();
  return (
    <>
      {!userId ? (
        <main className="flex flex-1 flex-col items-center justify-center min-h-[80vh] bg-zinc-50 dark:bg-black px-4">
          <div className="flex flex-col items-center gap-8 max-w-2xl w-full">
            <Image
              src="/next.svg"
              alt="App logo"
              width={120}
              height={32}
              className="dark:invert mb-2"
              priority
            />
            <h1 className="text-4xl font-bold text-center text-zinc-900 dark:text-zinc-50">
              Instantly Shorten & Manage Your Links
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 text-center max-w-xl">
              LinkShortenerPro lets you create short, memorable links, track analytics, and manage all your URLs in one secure dashboard.
            </p>
            <div className="flex flex-col gap-4 w-full items-center">
              <SignInButton mode="modal">
                <Button size="lg" className="w-48">
                  Get Started
                </Button>
              </SignInButton>
            </div>
            <ul className="grid gap-3 mt-8 w-full max-w-lg">
              <li className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                Shorten long URLs instantly
              </li>
              <li className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                Secure, reliable, and fast redirection
              </li>
              <li className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                Analytics & tracking for every link
              </li>
              <li className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                Manage all your links in a personal dashboard
              </li>
              <li className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                Sign in securely with Clerk
              </li>
            </ul>
          </div>
        </main>
      ) : (
        <UserLinksList />
      )}
    </>
  );
}
