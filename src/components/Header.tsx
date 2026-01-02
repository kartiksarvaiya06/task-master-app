import { Logo } from '@/components/icons';

export function Header() {
  return (
    <header className="flex items-center gap-3 px-4 py-4 border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10 md:px-6">
      <Logo className="w-8 h-8 text-primary" />
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline text-foreground">
        Task Master
      </h1>
    </header>
  );
}
