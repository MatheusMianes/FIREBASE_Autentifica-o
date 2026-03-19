'use client';

import { signOut } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Gamepad2, LogOut, Search, ShoppingCart, User as UserIcon } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { GameCard } from '@/components/game-card';
import { Input } from './ui/input';

const newGames = [
  { id: '1', title: 'Cyberpunk 2077', price: 'R$ 199,99', image: PlaceHolderImages.find(img => img.id === 'cyberpunk-2077')! },
  { id: '2', title: 'Red Dead Redemption 2', price: 'R$ 249,99', image: PlaceHolderImages.find(img => img.id === 'red-dead-redemption-2')! },
  { id: '3', title: 'The Witcher 3: Wild Hunt', price: 'R$ 129,99', image: PlaceHolderImages.find(img => img.id === 'the-witcher-3')! },
];

const retroGames = [
  { id: '4', title: 'Super Mario Bros.', price: 'R$ 49,99', image: PlaceHolderImages.find(img => img.id === 'super-mario-bros')! },
  { id: '5', title: 'The Legend of Zelda', price: 'R$ 59,99', image: PlaceHolderImages.find(img => img.id === 'the-legend-of-zelda')! },
  { id: '6', title: 'Pac-Man', price: 'R$ 29,99', image: PlaceHolderImages.find(img => img.id === 'pac-man')! },
];

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image')!;

function UserMenu() {
  const { user } = useUser();
  const auth = useAuth();
  const { toast } = useToast();

  const handleSignOut = () => {
    if (auth) {
      signOut(auth);
      toast({
        title: "Sessão Encerrada",
        description: "Sua sessão foi encerrada com segurança."
      });
    }
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'Usuário'} />
            <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.displayName}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserIcon className="mr-2 h-4 w-4" />
          <span>Perfil</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleSignOut}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Sair</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function GameStore() {
  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-7xl items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2">
              <Gamepad2 className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Loja de Jogos</span>
            </a>
            <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Lançamentos</a>
              <a href="#" className="hover:text-primary transition-colors">Retrô</a>
              <a href="#" className="hover:text-primary transition-colors">Promoções</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar jogos..." className="pl-9 w-48 lg:w-64" />
            </div>
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Carrinho</span>
            </Button>
            <UserMenu />
          </div>
        </div>
      </header>

      <main className="container max-w-7xl mx-auto py-8 px-4">
        <section className="relative w-full h-[400px] rounded-lg overflow-hidden mb-12">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-white drop-shadow-lg">Mundos incríveis esperam por você</h1>
            <p className="mt-2 text-lg text-white/90 drop-shadow-md max-w-xl">Explore os maiores lançamentos e reviva os clássicos que marcaram gerações.</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold font-headline mb-6">Lançamentos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-headline mb-6">Jogos Retrô</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {retroGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t mt-12 py-8">
        <div className="container max-w-7xl text-center text-muted-foreground text-sm">
          <p>&copy; 2024 Loja de Jogos. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
