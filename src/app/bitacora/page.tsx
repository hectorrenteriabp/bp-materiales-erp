import { requireModulo } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fechaHora } from "@/lib/format";
import { PageHeader, TableShell, EmptyState } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function BitacoraPage() {
  await requireModulo("bitacora");
  const entradas = await prisma.bitacora.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <PageHeader
        title="Bitácora"
        subtitle="Auditoría de acciones del sistema (últimas 200)"
      />
      {entradas.length === 0 ? (
        <EmptyState message="Sin actividad registrada todavía." />
      ) : (
        <TableShell
          head={
            <tr>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Usuario</th>
              <th className="px-4 py-3">Módulo</th>
              <th className="px-4 py-3">Acción</th>
              <th className="px-4 py-3">Detalle</th>
            </tr>
          }
        >
          {entradas.map((e) => (
            <tr key={e.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 whitespace-nowrap text-slate-400">{fechaHora(e.createdAt)}</td>
              <td className="px-4 py-3 font-medium text-slate-700">{e.usuario}</td>
              <td className="px-4 py-3 text-slate-500">{e.modulo}</td>
              <td className="px-4 py-3 text-slate-700">{e.accion}</td>
              <td className="px-4 py-3 text-xs text-slate-500">{e.detalle ?? "—"}</td>
            </tr>
          ))}
        </TableShell>
      )}
    </div>
  );
}
