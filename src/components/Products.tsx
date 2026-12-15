import { useState } from "react";
import { ProductCarousel } from "./ProductCarousel";

export interface ProductMedia {
  type: "image" | "video";
  src: string;
}
interface Product {
  slug: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  imagen: string;
  multimedia?: ProductMedia[];
  etiqueta?: string;
  presentaciones?: string[];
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
  // TODO: Este producto no lo tengo
  {
    slug: "Diamond-Shine",
    nombre: "Diamond Shine",
    categoria: "",
    descripcion: "Pendiente",
    imagen: "https://placehold.co/600x450?text=Imagen+no+disponible",
    presentaciones: ["250gr", "500gr", "1kg"],
  },
  //TODO: ESTE Producto no lo tengo
  {
    slug: "Brillarelle",
    nombre: "Brillarelle",
    categoria: "",
    descripcion: "Pendiente",
    imagen: "https://placehold.co/600x450?text=Imagen+no+disponible",
     multimedia: [
    { type: "image", src: "/images/Eco-Green.jpg" },
    { type: "image", src: "/images/BioClean.jpg" },
    { type: "image", src: "/images/BioClean.jpg" },
    { type: "image", src: "/images/BioClean.jpg" },
    { type: "image", src: "/images/BioClean.jpg" },
    { type: "video", src: "/images/inox-Clean.mp4" },
  ],
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  {
    slug: "Eco-Green",
    nombre: "EcoGreen",
    categoria: "desengrasantes",
    descripcion:
      "Desengrasante concentrado para eliminar grasa en motores y mas.",
    imagen: "/images/Eco-Green.jpg",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  {
    slug: "BioClean",
    nombre: "BioClean",
    categoria: "limpieza",
    descripcion: "Detergente neutro con una alta versatilidad.",
    imagen: "/images/BioClean.jpg",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  {
    slug: "Fast-Clean",
    nombre: "Fast Cleaner",
    categoria: "desengrasantes",
    descripcion:
      "Desengrasante concentrado que elimina la suciedad y grasa dificil de remover.",
    imagen: "/images/Fast-Cleaner.jpg",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  {
    slug: "Alucrom-Plus",
    nombre: "Alucrom Plus",
    categoria: "desincrustantes",
    descripcion:
      "Se usa para eliminar incrustaciones en aluminio y acero inoxidable.",
    imagen: "/images/Alucrom-Plus.jpg",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  {
    slug: "InoxClean",
    nombre: "InoxClean",
    categoria: "desincrustantes",
    descripcion: "Elimina las manchas de sarro en acero inoxidable 100%.",
    imagen: "/images/inox-Clean.jpg",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  {
    slug: "EC-100",
    nombre: "EC-100",
    categoria: "desincrustantes",
    descripcion:
      "Elimina el concreto de todo tipo de maquinaria y superficies.",
    imagen: "/images/EC-100.jpg",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  // TODO: Este producto no lo tengo
  {
    slug: "Quita-Goma",
    nombre: "Quita Goma",
    categoria: "",
    descripcion: "Pendiente",
    imagen: "https://placehold.co/600x450?text=Imagen+no+disponible",
    presentaciones: ["250ml", "1lts", "5lts", "20lts"],
  },
  // TODO: No tengo Imagen
  {
    slug: "Biocida",
    nombre: "Biocida",
    categoria: "desinfectantes",
    descripcion:
      "Actua como desinfectante, germicida de microorganismos presentes.",
    imagen: "/images/BioCida.jpg",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  // TODO: Este producto no lo tengo
  {
    slug: "Linea-Automotriz",
    nombre: "Linea Automotriz",
    categoria: "",
    descripcion: "Pendiente",
    imagen: "https://placehold.co/600x450?text=Imagen+no+disponible",
    presentaciones: ["250ml", "1lts", "5lts", "20lts"],
  },
  // TODO: No tengo imagen
  {
    slug: "Crema-Para-Mecanicos",
    nombre: "Crema para mecanicos",
    categoria: "limpieza",
    descripcion:
      "Efectivo limpiador para las manos en el trabajo  auttomotriz.",
    imagen: "https://placehold.co/600x450?text=Imagen+no+disponible",
    presentaciones: ["1lt", "20lts", "200lts"],
  },
  // //TODO: Esto no supe que onda me sobran
  // {
  //   slug: "Fresh-Clean",
  //   nombre: "Fresh Clean",
  //   categoria: "limpieza",
  //   descripcion: "Limpiadores multiusos para toda superficie que no este en contacto con los alimentos.",
  //   imagen: "/images/Fresh-Clean.jpg",
  // },

  // {
  //   slug: "Gemicida",
  //   nombre: "Gemicida",
  //   categoria: "desinfectantes",
  //   descripcion:"Es un sanitizante con una amplia gama de aplicaciones.",
  // imagen: "https://placehold.co/600x450?text=Imagen+no+disponible",

  // },
  //  {
  //   slug: "Germipino",
  //   nombre: "Germipino",
  //   categoria: "limpieza",
  //   descripcion: "Detergente completamente soluble en agua.",
  //   imagen: "/images/Germipino.jpg",

  // },
  // {
  //   slug: "Glass-Shine",
  //   nombre: "Glass Shine",
  //   categoria: "limpieza",
  //   descripcion:
  //     "Limpiador profundo en superficies como vidrios, cristales etc.",
  //   imagen: "https://placehold.co/600x450?text=Imagen+no+disponible",

  // },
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
              {/* Carrusel */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 sm:aspect-auto sm:w-2/5 sm:shrink-0">
                <ProductCarousel
                  media={product.multimedia || [{ type: "image", src: product.imagen }]}
                  name={product.nombre}
                />
                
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

                {/* Presentaciones */}
                {product.presentaciones &&
                  product.presentaciones.length > 0 && (
                    <div className="mb-6">
                      <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-gray-400">
                        Presentaciones disponibles
                      </span>

                      <div className="flex flex-wrap gap-2">
                        {product.presentaciones.map((presentacion) => (
                          <span
                            key={presentacion}
                            className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700"
                          >
                            {presentacion}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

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
