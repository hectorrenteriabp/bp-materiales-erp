import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

// ------------------------------------------------------------------
// Auditoría global de borrados (delete / deleteMany)
// ------------------------------------------------------------------
// Cualquier delete / deleteMany de CUALQUIER modelo se anota en la tabla
// Bitacora ANTES de ejecutarse, para que nunca haya un borrado "invisible".
function createPrismaClient() {
  const adapter = new PrismaPg({ connectionString });
  const base = new PrismaClient({ adapter });

  return base.$extends({
    query: {
      $allModels: {
        async delete({ model, args, query }) {
          const detalle = JSON.stringify((args as { where?: unknown })?.where ?? {});
          try {
            await base.bitacora.create({
              data: {
                usuario: "Sistema (auditoría)",
                modulo: model,
                accion: "DELETE",
                detalle: detalle.slice(0, 500),
              },
            });
          } catch {}
          return query(args);
        },
        async deleteMany({ model, args, query }) {
          const detalle = JSON.stringify((args as { where?: unknown })?.where ?? {});
          let count = 0;
          try {
            const dyn = base as unknown as Record<string, { count: (a: unknown) => Promise<number> }>;
            count = await dyn[model].count({ where: (args as { where?: unknown })?.where });
          } catch {}
          try {
            await base.bitacora.create({
              data: {
                usuario: "Sistema (auditoría)",
                modulo: model,
                accion: "DELETE_MANY",
                detalle: `${count} fila(s) coincidían · where=${detalle}`.slice(0, 500),
              },
            });
          } catch {}
          return query(args);
        },
      },
    },
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
