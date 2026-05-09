import Image from "next/image";

const features = [
  {
    icon: "🔒",
    title: "Authentication",
    description: "Secure sign-in/sign-up with Clerk. Only authenticated users can access the dashboard.",
  },
  {
    icon: "📊",
    title: "Dashboard",
    description: "Manage, track, and analyze all your shortened links in one place.",
  },
  {
    icon: "⚡",
    title: "Fast Redirection",
    description: "Lightning-fast link redirects with custom short URLs.",
  },
  {
    icon: "📝",
    title: "Link Management",
    description: "Create, edit, and delete short links. See click stats and analytics.",
  },
  {
    icon: "🛡️",
    title: "Privacy & Security",
    description: "All user data is protected. No public access to your links or stats.",
  },
  {
    icon: "🌙",
    title: "Dark Mode",
    description: "Beautiful, accessible UI with full dark mode support.",
  },
  {
    icon: "🧩",
    title: "Modern Stack",
    description: "Built with Next.js, Drizzle ORM, and shadcn/ui for reliability and speed.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-background text-foreground font-sans px-4">
      <main className="w-full max-w-3xl flex flex-col items-center py-20 gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <Image
            src="/next.svg"
            alt="App logo"
            width={100}
            height={20}
            className="dark:invert"
            priority
          />
          <h1 className="text-4xl font-bold tracking-tight">linkshortenerpro</h1>
          <p className="text-lg max-w-xl text-muted-foreground">
            Modern, secure, and scalable URL shortener. Shorten, manage, and track your links with ease.
          </p>
        </div>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm"
            >
              <span className="text-3xl">{feature.icon}</span>
              <div>
                <h2 className="text-xl font-semibold mb-1">{feature.title}</h2>
                <p className="text-base text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </section>
        <div className="flex flex-col items-center gap-2 mt-8">
          <a
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-lg font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Go to Dashboard
          </a>
          <span className="text-sm text-muted-foreground">Sign in required for dashboard access</span>
        </div>
      </main>
    </div>
  );
}
