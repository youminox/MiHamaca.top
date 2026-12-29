import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#ece0d8] px-6 pt-28 pb-20">
      <div className="max-w-lg rounded-[2rem] border border-[#100d0c]/12 bg-white p-10 text-center shadow-sm">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404
        </p>
        <h1 className="ravel-h mt-3 text-4xl sm:text-5xl">Página no encontrada.</h1>
        <p className="mt-4 text-base text-[#100d0c]/75">
          La guía o categoría que buscas no existe o fue movida. Puedes calcular la hamaca ideal
          para tu espacio o explorar el catálogo completo.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn">
            Volver al inicio
          </Link>
          <Link href="/selector-de-hamacas/" className="more">
            Ir al selector
          </Link>
        </div>
      </div>
    </div>
  );
}
