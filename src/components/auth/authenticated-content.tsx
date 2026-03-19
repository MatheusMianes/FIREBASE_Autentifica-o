'use client';

import { GameStore } from '@/components/game-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sendEmailVerification, User } from 'firebase/auth';
import { WelcomePage } from '@/components/welcome-page';

function EmailVerification({ user }: { user: User }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const interval = setInterval(async () => {
      await user.reload();
      if (user.emailVerified) {
        window.location.reload();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [user]);

  const handleResend = async () => {
    setIsSubmitting(true);
    setError('');
    try {
      await sendEmailVerification(user);
      setIsSent(true);
    } catch (err: any) {
      setError(err.message);
    }
    setIsSubmitting(false);
  };

  const handleReload = async () => {
    setIsSubmitting(true);
    await user.reload();
    if (user.emailVerified) {
      window.location.reload();
    } else {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-auto shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Verifique seu e-mail</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-4">Enviamos um link de verificação para o seu e-mail. Por favor, verifique sua caixa de entrada e clique no link para continuar.</p>
          {isSent && <p className="mb-4 text-green-500">Um novo link de verificação foi enviado.</p>}
          {error && <p className="mb-4 text-red-500">{error}</p>}
          <div className="flex flex-col gap-4">
            <Button onClick={handleReload} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : 'Já verifiquei, continuar'}
            </Button>
            <Button onClick={handleResend} variant="outline" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : 'Reenviar link de verificação'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function AuthenticatedContent({ user }: { user: User | null }) {
  // State machine to manage content: loading, needs verification, show welcome, or show store
  const [pageState, setPageState] = useState<'loading' | 'verify-email' | 'welcome' | 'store'>('loading');

  useEffect(() => {
    // This effect runs only on the client.
    // On the server, and on initial client render, the state is 'loading', preventing hydration mismatch.
    if (!user) {
      setPageState('loading');
      return;
    }
    
    if (!user.emailVerified) {
      setPageState('verify-email');
      return;
    }

    // After email is verified, decide whether to show Welcome page or Game Store
    const hasSeenWelcome = sessionStorage.getItem('welcomePageSeen') === 'true';
    if (hasSeenWelcome) {
      setPageState('store');
    } else {
      setPageState('welcome');
    }
  }, [user]);

  const handleContinueToStore = () => {
    sessionStorage.setItem('welcomePageSeen', 'true');
    setPageState('store');
  };

  switch (pageState) {
    case 'verify-email':
      // user is guaranteed to be non-null here because of the useEffect check
      return <EmailVerification user={user!} />;
    case 'welcome':
      return <WelcomePage user={user!} onContinue={handleContinueToStore} />;
    case 'store':
      return <GameStore />;
    case 'loading':
    default:
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="w-10 h-10 animate-spin" />
        </div>
      );
  }
}
