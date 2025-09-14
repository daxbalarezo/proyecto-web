import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white bg-gray-700">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="absolute inset-0 z-0">
          
        </div>
        <div className="relative z-20 p-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Bienestar y Cuidado Profesional a tu Alcance</h1>
          <p className="text-lg md:text-xl mb-8">Descubre un espacio dedicado a tu salud integral.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/agendar-cita">Agendar Cita Ahora</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/productos">Ver Nuestros Productos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Presentación Breve */}
      <section className="container mx-auto py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Conócenos</h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-6">Somos un equipo de profesionales apasionados por el bienestar, comprometidos con ofrecerte la mejor atención y productos de calidad.</p>
        <Link href="/sobre-nosotros" className="text-primary hover:underline font-semibold">
          Más sobre nuestra historia →
        </Link>
      </section>

      {/* Testimonios */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-8">Lo que dicen nuestros clientes</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-6 rounded-lg shadow">
              <p className="text-gray-600 italic">"Una experiencia increíble. El personal es muy profesional y el ambiente es muy relajante. ¡Volveré!"</p>
              <p className="font-bold mt-4">- Cliente Satisfecho</p>
            </div>
             <div className="bg-background p-6 rounded-lg shadow">
              <p className="text-gray-600 italic">"Los productos son de altísima calidad. He notado una gran diferencia en mi piel desde que los uso."</p>
              <p className="font-bold mt-4">- Cliente Feliz</p>
            </div>
             <div className="bg-background p-6 rounded-lg shadow">
              <p className="text-gray-600 italic">"Agendar la cita fue muy fácil y rápido a través de la web. Me encanta la organización."</p>
              <p className="font-bold mt-4">- Cliente Recurrente</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Final */}
      <section className="container mx-auto py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para empezar?</h2>
          <p className="text-gray-600 mb-8">Da el primer paso hacia tu bienestar.</p>
          <Button asChild size="lg">
            <Link href="/agendar-cita">Agenda tu cita hoy</Link>
          </Button>
      </section>
    </div>
  );
}