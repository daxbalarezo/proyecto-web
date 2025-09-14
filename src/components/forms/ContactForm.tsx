"use client";

import { useState } from "react";
import { Button } from "../ui/Button";

export function ContactForm() {
  const [status, setStatus] = useState("");
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Enviando...");
    
    // Simulación de envío a un backend
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log("Formulario enviado");
    setStatus("¡Mensaje enviado con éxito!");
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setStatus(""), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-background p-6 rounded-lg shadow">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre Completo</label>
        <input type="text" id="name" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"/>
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
        <input type="email" id="email" name="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"/>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mensaje</label>
        <textarea id="message" name="message" rows={4} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"></textarea>
      </div>
      <Button type="submit" className="w-full" disabled={status.includes("Enviando")}>
        {status || "Enviar Mensaje"}
      </Button>
      {status.includes("éxito") && <p className="text-green-600 text-center mt-2">{status}</p>}
    </form>
  );
}