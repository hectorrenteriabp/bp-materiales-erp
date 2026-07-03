import { PageHeader, Card } from "@/components/ui";

export default function EnConstruccion({
  titulo,
  subtitulo,
  fase,
}: {
  titulo: string;
  subtitulo: string;
  fase: string;
}) {
  return (
    <div>
      <PageHeader title={titulo} subtitle={subtitulo} />
      <Card className="flex flex-col items-center justify-center py-20 text-center">
        <span className="text-5xl">🚧</span>
        <p className="mt-4 text-sm font-semibold text-slate-700">Módulo en construcción</p>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          Este módulo se habilita en la <strong>{fase}</strong> de la migración.
          Mientras tanto sigue disponible el dashboard HTML actual.
        </p>
      </Card>
    </div>
  );
}
