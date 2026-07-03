import { requireModulo } from "@/lib/auth";
import EnConstruccion from "@/components/EnConstruccion";

export const dynamic = "force-dynamic";

export default async function PlaneacionPage() {
  await requireModulo("planeacion");
  return (
    <EnConstruccion
      titulo="Planeación"
      subtitulo="PT producibles por almacén (BoM × embalajes) y cambios de plan"
      fase="Fase 3"
    />
  );
}
