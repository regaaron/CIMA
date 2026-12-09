
import { ShieldCheck, Target, Users } from "lucide-react";

export const About = () => {
  const values = [
    {
      icon: <ShieldCheck size={24} />,
      title: "Calidad y confianza",
      description:
        "Buscamos ofrecer productos que cumplan con las necesidades de limpieza de cada cliente.",
    },
    {
      icon: <Target size={24} />,
      title: "Soluciones a tu medida",
      description:
        "Entendemos que cada negocio tiene necesidades diferentes. Te ayudamos a encontrar la solución adecuada.",
    },
    {
      icon: <Users size={24} />,
      title: "Atención personalizada",
      description:
        "Te acompañamos para encontrar los productos ideales para tus procesos de limpieza.",
    },
  ];

  return (
    <section id="nosotros" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Encabezado */}
        <div className="mb-12">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-blue-600">
            Conócenos
          </span>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            Somos CIMA,
            <br />
            tu aliado en limpieza industrial.
          </h2>
        </div>

        {/* Presentación */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

          {/* Texto */}
          <div>
            <p className="mb-6 text-lg leading-relaxed text-gray-600">
              En CIMA nos enfocamos en ofrecer soluciones de
              limpieza industrial y mantenimiento, proporcionando
              productos diseñados para responder a las distintas
              necesidades de empresas y negocios.
            </p>

            <p className="mb-8 leading-relaxed text-gray-500">
              Sabemos que mantener espacios, equipos y superficies
              en buenas condiciones es fundamental para cualquier
              operación. Por eso, buscamos brindarte alternativas
              prácticas, atención cercana y asesoría para que
              encuentres el producto adecuado.
            </p>

            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
            >
              Conoce nuestras soluciones
              <span></span>
            </a>
          </div>

          {/* Imagen */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80"
                alt="Personal realizando labores de limpieza profesional"
                className="h-[350px] w-full object-cover md:h-[450px]"
              />
            </div>

            <div className="absolute -bottom-6 left-6 rounded-xl bg-white p-5 shadow-xl md:-left-6">
              <p className="text-sm font-semibold text-gray-500">
                Nuestro compromiso
              </p>
              <p className="mt-1 text-xl font-bold text-blue-700">
                Calidad y servicio
              </p>
            </div>
          </div>

        </div>

        {/* Valores */}
        <div className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-3">
          {values.map((value, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                {value.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-gray-900">
                {value.title}
              </h3>

              <p className="leading-relaxed text-gray-500">
                {value.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
