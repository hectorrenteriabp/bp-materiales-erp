import { requireModulo } from "@/lib/auth";
import EnConstruccion from "@/components/EnConstruccion";

export const dynamic = "force-dynamic";

export default async function InventariosPage() {
  await requireModulo("inventarios");
  return (
    <EnConstruccion
      titulo="Inventarios"
      subtitulo="Veracidad, costo, salidas, ABC, Top 10, tendencia y MATE2122"
      fase="Fase 4"
    />
  );
}
