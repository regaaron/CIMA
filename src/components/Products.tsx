import { useState } from "react";

interface Product {
  slug: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  imagen: string;
//   etiqueta: string;
}

interface CatalogProps {
  onSelect: (product: string) => void;
}

const filters = [
  ["todos", "Todos"],
  ["desengrasantes", "Desengrasantes"],
  ["desinfectantes", "Desinfectantes"],
  ["desincrustantes", "Desincrustantes"],
  ["limpieza", "Limpieza"],
];

const products: Product[] = [
  {
    slug: "Eco-Green",
    nombre: "EcoGreen",
    categoria: "desengrasantes",
    descripcion:
      "Desengrasante concentrado para eliminar grasa en motores y mas.",
    imagen: "../public/images/Eco-Green.jpg",
    // etiqueta: "Más solicitado",
  },
  {
    slug: "Fast-Clean",
    nombre: "Fast Cleaner",
    categoria: "desengrasantes",
    descripcion:"Desengrasante concentrado que elimina la suciedad y grasa dificil de remover.",
    imagen: "../public/images/Fast-Cleaner.jpg",
    // etiqueta: "Uso industrial",
  },
  {
    slug: "BioClean",
    nombre: "BioClean",
    categoria: "limpieza",
    descripcion:"Detergente neutro con una alta versatilidad.",
    imagen: "../public/images/BioClean.jpg",
    // etiqueta: "Limpieza profunda",
  },
  {
    slug: "Germipino",
    nombre: "Germipino",
    categoria: "limpieza",
    descripcion: "Detergente completamente soluble en agua.",
    imagen: "../public/images/Germipino.jpg",
    // etiqueta: "Concentrado",
  },
  {
    slug: "Alucrom-Plus",
    nombre: "Alucrom Plus",
    categoria: "desincrustantes",
    descripcion: "Se usa para eliminar incrustaciones en aluminio y acero inoxidable.",
    imagen: "../public/images/Alucrom-Plus.jpg",
    // etiqueta: "Uso general",
  },
  {
    slug: "InoxClean",
    nombre: "InoxClean",
    categoria: "desincrustantes",
    descripcion:
      "Elimina las manchas de sarro en acero inoxidable 100%.",
    imagen: "../public/images/Inox-Clean.jpg",
    // etiqueta: "Uso profesional",
  },
  {
    slug: "EC-100",
    nombre: "EC-100",
    categoria: "desincrustantes",
    descripcion: "Elimina el concreto de todo tipo de maquinaria y superficies.",
    imagen: "../public/images/EC-100.jpg",
    // etiqueta: "Alto rendimiento",
  },
  {
    slug: "Fresh-Clean",
    nombre: "Fresh Clean",
    categoria: "limpieza",
    descripcion: "Limpiadores multiusos para toda superficie que no este en contacto con los alimentos.",
    imagen: "../public/images/Fresh-Clean.jpg",
    // etiqueta: "Industrial",
  },
  {
    slug: "Biocida",
    nombre: "Biocida",
    categoria: "desinfectantes",
    descripcion: "Actua como desinfectante, germicida de microorganismos presentes.",
    imagen: "https://placehold.co/600x450?text=Producto+9",
    // etiqueta: "Concentrado",
  },
  {
    slug: "Crema-Para-Mecanicos",
    nombre: "Crema para mecanicos",
    categoria: "limpieza",
    descripcion: "Efectivo limpiador para las manos en el trabajo  auttomotriz.",
    imagen: "https://placehold.co/600x450?text=Producto+10",
    // etiqueta: "Multiusos",
  },
  {
    slug: "Glass-Shine",
    nombre: "Glass Shine",
    categoria: "limpieza",
    descripcion: "Limpiador profundo en superficies como vidrios, cristales etc.",
    imagen: "https://placehold.co/600x450?text=Producto+11",
    // etiqueta: "Profesional",
  },
  {
    slug: "Gemicida",
    nombre: "Gemicida",
    categoria: "desinfectantes",
    descripcion:"Es un sanitizante con una amplia gama de aplicaciones.",
    imagen: "https://placehold.co/600x450?text=Producto+12",
    // etiqueta: "Uso industrial",
  },
];

export const Products = ({ onSelect }: CatalogProps) => {
  const [filter, setFilter] = useState("todos");

  const visible = products.filter(
    (product) => filter === "todos" || product.categoria === filter,
  );

  return (
    <section id="productos" className="bg-[#EDF6F7] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-blue-600">
              Nuestras soluciones
            </span>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
              El producto correcto
              <br />
              para cada desafío.
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-gray-500">
            Conoce parte de nuestra línea de productos para diferentes
            necesidades de limpieza y mantenimiento.
          </p>
        </div>

        {/* Filtros */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrar productos"
          >
            {filters.map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                aria-pressed={filter === value}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  filter === value
                    ? "bg-blue-600 text-white shadow-md"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-blue-600 hover:text-blue-600"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <span className="text-sm text-gray-500" aria-live="polite">
            Mostrando {visible.length} productos
          </span>
        </div>

        {/* Productos */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {visible.map((product) => (
            <article
              key={product.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row"
            >
              {/* Imagen */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 sm:aspect-auto sm:w-2/5 sm:shrink-0">
                <img
                  src={product.imagen}
                  alt={product.nombre}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {/* <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm backdrop-blur">
                  {product.etiqueta}
                </span> */}
              </div>

              {/* Información */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <span className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                  {filters.find(([v]) => v === product.categoria)?.[1]}
                </span>

                <h3 className="mb-3 text-2xl font-bold text-gray-900">
                  {product.nombre}
                </h3>

                <p className="mb-6 leading-relaxed text-gray-500">
                  {product.descripcion}
                </p>

                <button
                  type="button"
                  onClick={() => onSelect(product.nombre)}
                  className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Consultar producto
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Nota inferior */}
        <div className="mt-12 rounded-2xl bg-blue-50 p-8 text-center">
          <p className="text-gray-700">
            ¿Buscas algo más? También contamos con otras soluciones de la línea
            industrial.
          </p>

          <a
            href="#contacto"
            className="mt-3 inline-block font-bold text-blue-700 hover:text-blue-900"
          >
            Pregúntanos →
          </a>
        </div>
      </div>
    </section>
  );
};
