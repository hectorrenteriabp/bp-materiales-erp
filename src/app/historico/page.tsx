import { requireModulo } from "@/lib/auth";
import EnConstruccion from "@/components/EnConstruccion";

export const dynamic = "force-dynamic";

export default async function HistoricoPage() {
  await requireModulo("historico");
  return (
    <EnConstruccion
      titulo="Histórico semanal"
      subtitulo="Tendencia semanal de inventario y plan"
      fase="Fase 5"
    />
  );
}
