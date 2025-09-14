import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary border-t">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 py-12">
        <div>
          <h3 className="text-xl font-bold mb-4 text-primary">Logo</h3>
          <p className="text-gray-600">Tu espacio de cuidado y bienestar.</p>
          <div className="flex space-x-4 mt-4 text-gray-500">
            <a href="#" aria-label="Facebook" className="hover:text-primary"><Facebook /></a>
            <a href="#" aria-label="Instagram" className="hover:text-primary"><Instagram /></a>
            <a href="#" aria-label="Twitter" className="hover:text-primary"><Twitter /></a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Navegación</h4>
          <ul className="space-y-2 text-gray-600">
            <li><Link href="/sobre-nosotros" className="hover:text-primary">Sobre Nosotros</Link></li>
            <li><Link href="/productos" className="hover:text-primary">Productos</Link></li>
            <li><Link href="/comunidad" className="hover:text-primary">Comunidad</Link></li>
            <li><Link href="/contacto" className="hover:text-primary">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-gray-600">
            <li><Link href="/faq" className="hover:text-primary">Preguntas Frecuentes</Link></li>
            <li><Link href="/privacidad" className="hover:text-primary">Política de Privacidad</Link></li>
            <li><Link href="/terminos" className="hover:text-primary">Términos y Condiciones</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contacto Rápido</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Email: contacto@centro.com</li>
            <li>Teléfono: +51 987 654 321</li>
          </ul>
        </div>
      </div>
      <div className="text-center py-4 border-t text-gray-500">
        <p>© {new Date().getFullYear()} Centro de Bienestar. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}