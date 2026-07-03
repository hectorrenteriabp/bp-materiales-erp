import { requireModulo } from "@/lib/auth";
import EnConstruccion from "@/components/EnConstruccion";

export const dynamic = "force-dynamic";

export default async function TrackingPage() {
  await requireModulo("tracking");
  return (
    <EnConstruccion
      titulo="Tracking"
      subtitulo="Seguimiento de cortos (OC), traslados y órdenes GLM"
      fase="Fase 3"
    />
  );
}
