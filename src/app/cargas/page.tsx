import { requireModulo } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fechaHora } from "@/lib/format";
import { PageHeader, TableShell, Badge, EmptyState, Card } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function CargasPage() {
  await requireModulo("cargas");
  const cargas = await prisma.cargaExcel.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { usuario: true },
  });

  return (
    <div>
      <PageHeader
        title="Cargas de Excel"
        subtitle="Sube Referencia_Inventario_BP.xlsx para actualizar todos los módulos"
      />

      <Card className="mb-6 flex flex-col items-center justify-center border-2 border-dashed border-brand-300 bg-brand-50/50 py-14 text-center">
        <span className="text-4xl">⬆️</span>
        <p className="mt-3 text-sm font-semibold text-slate-700">Carga de archivos</p>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          El uploader (Vercel Blob + procesamiento de las 11 hojas) se habilita en
          la <strong>Fase 1</strong>. Aquí quedará el historial de cargas con su estatus.
        </p>
      </Card>

      {cargas.length === 0 ? (
        <EmptyState message="Sin cargas registradas." />
      ) : (
        <TableShell
          head={
            <tr>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Archivo</th>
              <th className="px-4 py-3">Usuario</th>
              <th className="px-4 py-3">Estatus</th>
              <th className="px-4 py-3">Detalle</th>
            </tr>
          }
        >
          {cargas.map((c) => (
            <tr key={c.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 whitespace-nowrap text-slate-400">{fechaHora(c.createdAt)}</td>
              <td className="px-4 py-3 font-medium text-slate-700">{c.archivo}</td>
              <td className="px-4 py-3 text-slate-500">{c.usuario?.nombre ?? "—"}</td>
              <td className="px-4 py-3"><Badge value={c.estatus} /></td>
              <td className="px-4 py-3 text-xs text-slate-500">{c.error ?? "—"}</td>
            </tr>
          ))}
        </TableShell>
      )}
    </div>
  );
}
