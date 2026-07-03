import Link from "next/link";

export default function SinAccesoPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <span className="text-5xl">🔒</span>
      <h1 className="mt-4 text-xl font-bold text-slate-800">Sin acceso a este módulo</h1>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        Tu usuario no tiene permiso para ver esta sección. Solicita acceso al administrador del sistema.
      </p>
      <Link href="/" className="mt-6 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700">
        Volver al inicio
      </Link>
    </div>
  );
}
