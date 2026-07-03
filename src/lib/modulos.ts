// Catálogo de módulos para el control de permisos por usuario.
export type ModuloKey =
  | "tablero"
  | "inventarios"
  | "mrp"
  | "planeacion"
  | "six"
  | "tracking"
  | "capacidad"
  | "cargas"
  | "historico"
  | "bitacora"
  | "usuarios";

export const modulos: { key: ModuloKey; label: string }[] = [
  { key: "tablero", label: "Tablero ejecutivo" },
  { key: "inventarios", label: "Inventarios (veracidad, ABC, costo, salidas)" },
  { key: "mrp", label: "Plan MRP (resumen, cortos, traslados, GLM, cobertura)" },
  { key: "planeacion", label: "Planeación (PT producibles, cambios de plan)" },
  { key: "six", label: "Six Pack (pedidos de clientes)" },
  { key: "tracking", label: "Tracking (OC, traslados, GLM)" },
  { key: "capacidad", label: "Capacidad de almacenes (edición)" },
  { key: "cargas", label: "Cargas de Excel" },
  { key: "historico", label: "Histórico semanal" },
  { key: "bitacora", label: "Bitácora / auditoría" },
  { key: "usuarios", label: "Usuarios (administración)" },
];

// Roles del sistema y sus permisos por defecto (el admin los puede ajustar
// por usuario desde el módulo Usuarios).
export const roles = ["admin", "compras", "planeacion", "almacen"] as const;
export type Rol = (typeof roles)[number];

export const PERMISOS_DEFAULT: Record<string, ModuloKey[]> = {
  admin: [], // acceso total implícito
  compras: ["tablero", "mrp", "tracking", "historico"],
  planeacion: ["tablero", "mrp", "planeacion", "six", "historico"],
  almacen: ["tablero", "inventarios", "capacidad", "tracking"],
};

export function tienePermiso(rol: string, permisos: string, modulo: ModuloKey): boolean {
  if (rol === "admin") return true;
  const set = permisos.split(",").map((s) => s.trim()).filter(Boolean);
  return set.includes(modulo);
}
