import { requireModulo } from "@/lib/auth";
import EnConstruccion from "@/components/EnConstruccion";

export const dynamic = "force-dynamic";

export default async function SixPage() {
  await requireModulo("six");
  return (
    <EnConstruccion
      titulo="Six Pack"
      subtitulo="Pedidos de clientes y embarques"
      fase="Fase 3"
    />
  );
}
