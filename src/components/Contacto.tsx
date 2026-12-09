
import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

import {
  MapPin,
  Mail,
  Phone,
  
  MessageCircle,
} from "lucide-react";

export const Contacto = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formRef.current) return;

    setLoading(true);
    setStatus("");
    setSuccess(false);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("¡Mensaje enviado correctamente! Gracias por contactarnos.");
      setSuccess(true);
      formRef.current.reset();
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
      setStatus("No se pudo enviar el mensaje. Inténtalo nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Encabezado */}
        <div className="mb-12">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-blue-600">
            Contacto
          </span>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            Estamos aquí
            <br />
            para ayudarte.
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-gray-500">
            ¿Tienes alguna duda o necesitas más información?
            Escríbenos y con gusto nos pondremos en contacto contigo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">

          {/* Información de contacto */}
          <div className="flex flex-col justify-between rounded-2xl bg-blue-700 p-8 text-white lg:col-span-2">

            <div>
              <h3 className="mb-3 text-2xl font-bold">
                Nos encantaría escucharte.
              </h3>

              <p className="mb-10 leading-relaxed text-blue-100">
                Estamos disponibles para resolver tus dudas,
                proporcionarte información y ayudarte con lo que necesites.
              </p>

              <div className="space-y-7">

                {/* Teléfono */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Phone size={21} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">Teléfono</p>
                    <p className="font-semibold">Tu número de contacto</p>
                  </div>
                </div>

                {/* Correo */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Mail size={21} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">
                      Correo electrónico
                    </p>
                    <p className="font-semibold">contacto@cima.com</p>
                  </div>
                </div>

                {/* Ubicación */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">Ubicación</p>
                    <p className="font-semibold">
                      Aguascalientes, México
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Redes sociales */}
            <div className="mt-14">
              <p className="mb-4 text-sm font-semibold text-blue-100">
                Síguenos en nuestras redes
              </p>

              <div className="flex gap-3">

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
                >
                  <Phone size={21} />
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
                >
                  <Phone size={21} />
                </a>

                <a
                  href="https://wa.me/52XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
                >
                  <MessageCircle size={21} />
                </a>

              </div>
            </div>

          </div>

          {/* Formulario */}
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm lg:col-span-3">

            <h3 className="text-2xl font-bold text-gray-900">
              Envíanos un mensaje
            </h3>

            <p className="mb-8 mt-2 text-gray-500">
              Completa los siguientes campos y nos pondremos en contacto contigo.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Correo electrónico */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Tu correo electrónico *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Mensaje */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  ¿En qué podemos ayudarte? *
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={5}
                  maxLength={3000}
                  rows={6}
                  placeholder="Escribe aquí tu duda o consulta..."
                  className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Estado del envío */}
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm font-medium ${
                    success ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {status}
                </p>
              )}

              {/* Botón */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Mail size={20} />

                {loading ? "Enviando..." : "Enviar mensaje"}

                {!loading && <span>↗</span>}
              </button>

              <p className="text-center text-xs text-gray-400">
                Tu mensaje será enviado directamente a nuestro correo electrónico.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
