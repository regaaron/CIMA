import { MapPin, Clock, Navigation } from "lucide-react";

export const Mapa = () => {
  // Cambia esta dirección cuando tengas la ubicación definitiva
  const address = "Aguascalientes, Aguascalientes, México";

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="ubicacion" className="bg-[#EDF6F7]  px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <div className="mb-12">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-blue-600">
            Encuéntranos
          </span>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            Estamos cerca
            <br />
            de tu negocio.
          </h2>
        </div>

        {/* Contenido */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* Información */}
          <div className="space-y-8">
            <p className="max-w-lg text-lg leading-relaxed text-gray-500">
              En CIMA estamos listos para ayudarte a encontrar las mejores
              soluciones de limpieza industrial. Visítanos o contáctanos para
              recibir atención personalizada.
            </p>

            {/* Dirección */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MapPin size={24} />
              </div>

              <div>
                <h3 className="mb-1 font-bold text-gray-900">
                  Nuestra ubicación
                </h3>
                <p className="text-gray-500">{address}</p>
              </div>
            </div>

         

            {/* Botón */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
            >
              <Navigation size={18} />
              Cómo llegar
              
            </a>
          </div>

          {/* Mapa */}
          <div className="h-[350px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm md:h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10000.985660520624!2d-102.31405136524647!3d21.88328400602922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8429ee9469a24f55%3A0xfd03b02d3b057332!2sRudos%20Gotcha!5e0!3m2!1ses-419!2smx!4v1796841622696!5m2!1ses-419!2smx"
              width="600"
              height="450"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};
