export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a
          href="#inicio"
          aria-label="CIMA, ir al inicio"
          className="flex items-center gap-3"
        >
          <img
            src="../public/images/cima.jpg"
            alt="Logo de CIMA"
            className="h-12 w-12 rounded-lg object-contain"
          />

          <span className="text-lg font-bold leading-tight tracking-tight text-gray-900">
            Power
            <br />
            Clean
          </span>
        </a>

        {/* Navegación */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          <a
            href="#productos"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
          >
            Productos
          </a>
          <a
            href="#nosotros"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
          >
            Nosotros
          </a>
          <a
            href="#ubicacion"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
          >
            Ubicación
          </a>
           <a
            href="#contacto"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
          >
            Contacto
          </a>
        </nav>

        {/* Botón de contacto */}
        <a
          href="https://wa.me/524493877833?text=Hola,%20me%20gustaría%20solicitar%20una%20cotización."
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md"
        >
          Solicitar cotización
        </a>
      </div>
    </header>
  );
};
