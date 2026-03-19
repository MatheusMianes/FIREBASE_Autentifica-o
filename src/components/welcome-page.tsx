'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Gamepad2 } from 'lucide-react';
import type { User } from 'firebase/auth';

interface WelcomePageProps {
  onContinue: () => void;
  user: User;
}

export function WelcomePage({ onContinue, user }: WelcomePageProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-auto shadow-xl text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
             <Gamepad2 className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline mt-4">Bem-Vindo!</CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-2">
            Sua conta foi autenticada com sucesso.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-2">Logado como: <strong>{user.email}</strong></p>
          <p className="mb-6">Você está pronto para explorar um universo de jogos incríveis. Clique abaixo para começar sua jornada.</p>
          <Button onClick={onContinue} className="w-full" size="lg">
            Entrar na Loja
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
