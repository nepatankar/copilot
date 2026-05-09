import { auth } from '@clerk/nextjs/server';

export default async function DashboardPage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) {
    return redirectToSignIn();
  }
  return (
    <main>
      <h1>Dashboard</h1>
    </main>
  );
}
