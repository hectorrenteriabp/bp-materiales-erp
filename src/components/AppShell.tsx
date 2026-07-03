"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, grupos } from "@/lib/nav";
import { tienePermiso } from "@/lib/modulos";
import { cerrarSesionAction } from "@/app/auth-actions";

type Usuario = { nombre: string; email: string; rol: string; permisos: string };

const ROL_LABEL: Record<string, string> = {
  admin: "Administrador",
  compras: "Compras",
  planeacion: "Planeación",
  almacen: "Almacén",
};

export default function AppShell({
  usuario,
  children,
}: {
  usuario: Usuario;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const permitidos = navItems.filter((i) => tienePermiso(usuario.rol, usuario.permisos, i.modulo));
  const iniciales = usuario.nombre.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  const nav = (
    <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4 scrollbar-thin">
      {grupos.map((g) => {
        const items = permitidos.filter((i) => i.grupo === g);
        if (!items.length) return null;
        return (
          <div key={g}>
            <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-brand-300">{g}</p>
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive(item.href) ? "bg-brand-700 text-white" : "text-brand-100 hover:bg-brand-800/60 hover:text-white"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-full">
      <aside className="no-print hidden w-64 shrink-0 flex-col bg-brand-900 lg:flex">
        <div className="flex h-16 items-center gap-2 border-b-2 border-bpgold-500 px-5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-lg">🍓</span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">Berries Paradise</p>
            <p className="text-xs text-brand-300">Materiales & Planeación</p>
          </div>
        </div>
        {nav}
        <div className="border-t border-brand-800 px-5 py-3 text-[11px] text-brand-300">BP Materiales v1.0</div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col bg-brand-900">
            <div className="flex h-16 items-center justify-between border-b border-brand-800 px-5">
              <p className="text-sm font-bold text-white">BP · Materiales</p>
              <button onClick={() => setOpen(false)} className="text-xl text-brand-200">✕</button>
            </div>
            {nav}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 shadow-sm lg:px-8">
          <button onClick={() => setOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Abrir menú">☰</button>
          <span className="font-semibold text-slate-800 lg:hidden">BP · Materiales</span>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-slate-700">{usuario.nombre}</p>
              <p className="text-[11px] text-slate-400">{ROL_LABEL[usuario.rol] ?? usuario.rol}</p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">{iniciales}</span>
            <form action={cerrarSesionAction}>
              <button className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">Salir</button>
            </form>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
