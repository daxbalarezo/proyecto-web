import { Eye, Goal, Gem } from "lucide-react";

export default function SobreNosotrosPage() {
  return (
    <div className="container mx-auto p-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Conoce Nuestro Centro</h1>
      
      <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
        <div className="w-full h-auto rounded-lg shadow-lg overflow-hidden">
          
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-primary">Nuestra Historia</h2>
          <p className="text-gray-700 leading-relaxed">
            Fundado en 2020, nuestro centro nació de la pasión por el cuidado integral y el bienestar. Creemos que cada persona merece un espacio de tranquilidad y profesionalismo para reconectar consigo misma. A lo largo de los años, hemos crecido gracias a la confianza de nuestros clientes, manteniendo siempre nuestro compromiso con la excelencia y la calidez humana.
          </p>
        </div>
      </div>

      <div className="text-center bg-secondary py-12 rounded-lg">
        <h2 className="text-3xl font-bold mb-8">Nuestros Pilares</h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="flex flex-col items-center p-4">
            <Goal className="h-12 w-12 text-primary mb-4"/>
            <h3 className="text-xl font-semibold mb-2">Misión</h3>
            <p className="text-gray-600">Ofrecer servicios y productos de la más alta calidad para mejorar la salud y el bienestar de nuestros clientes.</p>
          </div>
          <div className="flex flex-col items-center p-4">
            <Eye className="h-12 w-12 text-primary mb-4"/>
            <h3 className="text-xl font-semibold mb-2">Visión</h3>
            <p className="text-gray-600">Ser el centro de bienestar de referencia en la comunidad, reconocidos por nuestra innovación y trato excepcional.</p>
          </div>
          <div className="flex flex-col items-center p-4">
            <Gem className="h-12 w-12 text-primary mb-4"/>
            <h3 className="text-xl font-semibold mb-2">Valores</h3>
            <p className="text-gray-600">Profesionalismo, Empatía, Calidad, Confianza e Innovación.</p>
          </div>
        </div>
      </div>
    </div>
  );
}