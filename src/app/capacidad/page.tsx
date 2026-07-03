import { requireModulo } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { int, fechaHora } from "@/lib/format";
import { PageHeader, TableShell, StatCard } from "@/components/ui";
import { actualizarCapacidad } from "./actions";
import SubmitBtn from "@/components/SubmitBtn";

export const dynamic = "force-dynamic";

export default async function CapacidadPage() {
  await requireModulo("capacidad");
  const almacenes = await prisma.almacen.findMany({
    where: { activo: true },
    orderBy: [{ zona: "asc" }, { codigo: "asc" }],
  });
  const total = almacenes.reduce((s, a) => s + a.capacidadPallets, 0);
  const zonas = [...new Set(almacenes.map((a) => a.zona))];

  return (
    <div>
      <PageHeader
        title="Capacidad de almacenes"
        subtitle="Capacidad en pallets por almacén — editable, se usa en el cálculo de ocupación"
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Capacidad total" value={`${int(total)} pallets`} tone="brand" />
        <StatCard label="Almacenes activos" value={String(almacenes.length)} tone="slate" />
        <StatCard label="Zonas" value={zonas.join(" · ")} tone="slate" />
      </div>

      <TableShell
        head={
          <tr>
            <th className="px-4 py-3">Almacén</th>
            <th className="px-4 py-3">Zona</th>
            <th className="px-4 py-3">Capacidad (pallets)</th>
            <th className="px-4 py-3">Última edición</th>
            <th className="px-4 py-3"></th>
          </tr>
        }
      >
        {almacenes.map((a) => (
          <tr key={a.id} className="hover:bg-slate-50">
            <td className="px-4 py-3 font-medium text-slate-800">
              {a.codigo}
              {a.nombre && <span className="ml-2 text-xs font-normal text-slate-400">{a.nombre}</span>}
            </td>
            <td className="px-4 py-3 text-slate-500">{a.zona}</td>
            <td className="px-4 py-3" colSpan={1}>
              <form action={actualizarCapacidad.bind(null, a.id)} className="flex items-center gap-2">
                <input
                  name="capacidadPallets"
                  type="number"
                  min={0}
                  step={1}
                  defaultValue={a.capacidadPallets}
                  className="w-28 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-right outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                />
                <SubmitBtn>Guardar</SubmitBtn>
              </form>
            </td>
            <td className="px-4 py-3 text-xs text-slate-400">
              {a.updatedBy ? `${a.updatedBy} · ${fechaHora(a.updatedAt)}` : "—"}
            </td>
            <td></td>
          </tr>
        ))}
      </TableShell>
    </div>
  );
}
