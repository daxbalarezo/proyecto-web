import Link from 'next/link';
import { User } from 'lucide-react';
import { Button } from '../ui/Button';

type MobileMenuProps = {
  navLinks: { href: string; label: string }[];
  onClose: () => void;
};

export function MobileMenu({ navLinks, onClose }: MobileMenuProps) {
  return (
    <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden">
      <nav className="flex flex-col items-center space-y-4 p-8">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="text-xl text-gray-700 hover:text-primary" onClick={onClose}>
            {link.label}
          </Link>
        ))}
        <div className="border-t w-full my-4"></div>
        <div className="flex flex-col items-center space-y-4 w-full">
            <Link href="/registro" className="flex items-center gap-2 text-xl" onClick={onClose}>
                <User /> Registro / Login
            </Link>
            <Button asChild className="w-full">
                <Link href="/agendar-cita" onClick={onClose}>Agendar Cita</Link>
            </Button>
        </div>
      </nav>
    </div>
  );
}