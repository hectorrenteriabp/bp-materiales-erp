const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  minimumFractionDigits: 2,
});

const numero = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 2 });
const entero = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });

export function money(value: number | null | undefined): string {
  return mxn.format(value ?? 0);
}

export function num(value: number | null | undefined): string {
  return numero.format(value ?? 0);
}

export function int(value: number | null | undefined): string {
  return entero.format(value ?? 0);
}

export function pct(value: number | null | undefined, decimales = 1): string {
  return `${(value ?? 0).toFixed(decimales)}%`;
}

export function fecha(value: Date | string | null | undefined): string {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toLocaleDateString("es-MX", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export function fechaHora(value: Date | string | null | undefined): string {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toLocaleString("es-MX", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function fechaInput(value: Date | string | null | undefined): string {
  if (!value) return "";
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toISOString().slice(0, 10);
}
