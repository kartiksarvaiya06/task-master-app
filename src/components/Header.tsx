
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { LogOut } from 'lucide-react';

export function Header() {
  const { user } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <header className="flex items-center justify-between gap-3 px-4 py-4 border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10 md:px-6">
      <div className="flex items-center gap-3">
        <Logo className="w-8 h-8 text-primary" />
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline text-foreground">
          Task Master
        </h1>
      </div>
      {user && (
        <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Log out">
          <LogOut className="w-5 h-5" />
        </Button>
      )}
    </header>
  );
}
