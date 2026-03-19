'use client';

import { useUser } from '@/firebase/auth/use-user';
import { LoginForm } from '@/components/auth/login-form';
import { AuthenticatedContent } from '@/components/auth/authenticated-content';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

function AuthSkeleton() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm mx-auto shadow-xl">
        <CardHeader className="items-center space-y-4 text-center">
          <Skeleton className="w-48 h-8" />
          <Skeleton className="w-64 h-4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="w-full h-10" />
        </CardContent>
      </Card>
    </div>
  );
}

export default function Home() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return <AuthSkeleton />;
  }

  return (
    <main className="flex items-center justify-center min-h-screen p-4 bg-background">
      {user ? <AuthenticatedContent user={user} /> : <LoginForm />}
    </main>
  );
}
