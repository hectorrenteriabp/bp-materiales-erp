import type { ModuloKey } from "@/lib/modulos";

export type NavItem = {
  href: string;
  label: string;
  icon: string; // emoji simple para evitar dependencias de iconos
  grupo: string;
  modulo: ModuloKey;
};

export const navItems: NavItem[] = [
  { href: "/", label: "Tablero ejecutivo", icon: "📊", grupo: "General", modulo: "tablero" },

  { href: "/mrp", label: "Plan MRP", icon: "📋", grupo: "MRP Materiales", modulo: "mrp" },
  { href: "/mrp/cortos", label: "Cortos", icon: "🔴", grupo: "MRP Materiales", modulo: "mrp" },
  { href: "/mrp/traslados", label: "Traslados", icon: "🔄", grupo: "MRP Materiales", modulo: "mrp" },
  { href: "/mrp/glm", label: "GLM", icon: "📦", grupo: "MRP Materiales", modulo: "mrp" },
  { href: "/mrp/cobertura", label: "Cobertura", icon: "📈", grupo: "MRP Materiales", modulo: "mrp" },
  { href: "/planeacion", label: "Planeación", icon: "🗓️", grupo: "MRP Materiales", modulo: "planeacion" },
  { href: "/six", label: "Six Pack", icon: "🍓", grupo: "MRP Materiales", modulo: "six" },
  { href: "/tracking", label: "Tracking", icon: "📌", grupo: "MRP Materiales", modulo: "tracking" },

  { href: "/inventarios", label: "Inventarios", icon: "📦", grupo: "Inventarios", modulo: "inventarios" },
  { href: "/capacidad", label: "Capacidad almacenes", icon: "🏭", grupo: "Inventarios", modulo: "capacidad" },
  { href: "/historico", label: "Histórico semanal", icon: "📅", grupo: "Inventarios", modulo: "historico" },

  { href: "/cargas", label: "Cargas de Excel", icon: "⬆️", grupo: "Datos", modulo: "cargas" },

  { href: "/bitacora", label: "Bitácora", icon: "📝", grupo: "Administración", modulo: "bitacora" },
  { href: "/usuarios", label: "Usuarios", icon: "👤", grupo: "Administración", modulo: "usuarios" },
];

export const grupos = ["General", "MRP Materiales", "Inventarios", "Datos", "Administración"];
