import { requireModulo } from "@/lib/auth";
import EnConstruccion from "@/components/EnConstruccion";

export const dynamic = "force-dynamic";

export default async function MrpPage() {
  await requireModulo("mrp");
  return (
    <EnConstruccion
      titulo="Plan MRP"
      subtitulo="Resumen, plan SKU×Almacén, cortos, traslados, GLM y cobertura"
      fase="Fase 3 (motor de cálculo en Fase 2)"
    />
  );
}
