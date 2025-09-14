import { ContactForm } from "@/components/forms/ContactForm";
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactoPage() {
  return (
    <div className="container mx-auto p-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Contacta con Nosotros</h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Estamos aquí para ayudarte. Rellena el formulario o utiliza uno de los métodos de contacto directo.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Información Directa</h2>
          <div className="space-y-6">
            <a href="tel:+51987654321" className="flex items-center gap-4 group">
              <Phone className="h-8 w-8 text-primary"/>
              <div>
                <h3 className="font-semibold text-lg group-hover:underline">Llámanos</h3>
                <p className="text-gray-600">+51 987 654 321</p>
              </div>
            </a>
            <a href="mailto:contacto@centrodebienestar.com" className="flex items-center gap-4 group">
              <Mail className="h-8 w-8 text-primary"/>
              <div>
                <h3 className="font-semibold text-lg group-hover:underline">Escríbenos</h3>
                <p className="text-gray-600">contacto@centrodebienestar.com</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <MapPin className="h-8 w-8 text-primary"/>
              <div>
                <h3 className="font-semibold text-lg">Visítanos</h3>
                <p className="text-gray-600">Av. Principal 123, Pimentel, Perú</p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t">
              <h3 className="font-semibold text-lg mb-2">Horario de Atención</h3>
              <p className="text-gray-600">Lunes a Viernes: 9:00 - 20:00</p>
              <p className="text-gray-600">Sábados: 10:00 - 14:00</p>
          </div>
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold mb-6">Envíanos un Mensaje</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}