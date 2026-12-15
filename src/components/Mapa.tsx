import { MapPin, Navigation } from "lucide-react";

export const Mapa = () => {
  // Cambia esto por la ubicación principal o el texto que quieras mostrar
  const address = "Aguascalientes, Aguascalientes, México";

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  // Link al mapa completo en My Maps (se abre en pantalla grande)
  const fullMapUrl =
    "https://www.google.com/maps/d/viewer?mid=19vM1N99wzCVnflniygpkv-YSe51O0d8";

  return (
    <section id="ubicacion" className="bg-[#EDF6F7] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <div className="mb-12">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-blue-600">
            Distribuidores
          </span>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            Estamos cerca
            <br />
            de tu negocio.
          </h2>
        </div>

        {/* Contenido */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-3">
          {/* Información */}
          <div className="space-y-8 lg:col-span-1">
            <p className="max-w-lg text-lg leading-relaxed text-gray-500">
              En CIMA estamos listos para ayudarte a encontrar las mejores
              soluciones de limpieza industrial. Encuentra tu distribuidor más
              cercano y haz clic en cada punto para ver su información.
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

            {/* Botones */}
            <div className="flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
              >
                <Navigation size={18} />
                Cómo llegar
              </a>

              <a
                href={fullMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-all hover:border-blue-600 hover:text-blue-600"
              >
                Ver mapa completo
              </a>
            </div>
          </div>

          {/* Mapa */}
          <div className="h-[400px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm md:h-[550px] lg:col-span-2">
            <iframe
              src="https://www.google.com/maps/d/embed?mid=19vM1N99wzCVnflniygpkv-YSe51O0d8&ehbc=2E312F"
              title="Mapa de distribuidores"
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};