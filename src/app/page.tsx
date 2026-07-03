import { requireModulo } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHeader, StatCard, Card } from "@/components/ui";
import { fechaHora } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function TableroPage() {
  const usuario = await requireModulo("tablero");
  const [nUsuarios, nAlmacenes, ultimaCarga] = await Promise.all([
    prisma.usuario.count({ where: { activo: true } }),
    prisma.almacen.count({ where: { activo: true } }),
    prisma.cargaExcel.findFirst({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div>
      <PageHeader
        title={`Hola, ${usuario.nombre.split(" ")[0]} 🍓`}
        subtitle="Tablero ejecutivo · Materiales & Planeación Berries Paradise"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Usuarios activos" value={String(nUsuarios)} tone="brand" />
        <StatCard label="Almacenes operativos" value={String(nAlmacenes)} tone="brand" />
        <StatCard
          label="Última carga de Excel"
          value={ultimaCarga ? fechaHora(ultimaCarga.createdAt) : "Sin cargas"}
          hint={ultimaCarga ? `${ultimaCarga.archivo} · ${ultimaCarga.estatus}` : "Sube Referencia_Inventario_BP.xlsx en Cargas"}
          tone={ultimaCarga?.estatus === "ok" ? "green" : "amber"}
        />
      </div>

      <Card className="mt-6 p-6">
        <p className="text-sm font-semibold text-slate-700">🚧 Migración en curso</p>
        <p className="mt-1 text-sm text-slate-500">
          Los KPIs del plan MRP, cobertura y capacidad aparecerán aquí cuando se
          complete la Fase 2 (motor de cálculo) y se suba la primera carga del
          Excel maestro.
        </p>
      </Card>
    </div>
  );
}
