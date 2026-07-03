// Seed inicial: usuario administrador + catálogo de almacenes operativos.
// Capacidades de respaldo tomadas de BP_Dashboard_Memoria_Proyecto.md (CAP_RESPALDO).
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { randomBytes, scryptSync } from "node:crypto";

const adapter = new PrismaPg({
  connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

// codigo, zona, capacidad en pallets
const ALMACENES: [string, string, number][] = [
  ["MABS", "Michoacán", 30],
  ["MLAJ", "Michoacán", 400],
  ["MPAZ", "Michoacán", 120],
  ["MPER", "Michoacán", 140],
  ["MREY", "Michoacán", 320],
  ["MSAY", "Michoacán", 211],
  ["MTAC", "Michoacán", 60],
  ["MZIR", "Michoacán", 30],
  ["5322", "Michoacán", 2500], // Tacámbaro / Berry Wonder S.A. de C.V.
  ["MIXT", "Jalisco", 10],
  ["MMAZ", "Jalisco", 55],
  ["MQUE", "Jalisco", 24],
  ["MQUI", "Jalisco", 50],
  ["MTAL", "Jalisco", 1784],
  ["MTAN", "Jalisco", 36],
  ["MTUX", "Jalisco", 370],
  ["MVIL", "Jalisco", 50],
  ["6007", "Sinaloa", 0], // excluido de traslados por distancia
];

async function main() {
  // ── Admin inicial ──────────────────────────────────────────────
  // Sin valores por defecto: deben venir de .env (nunca hardcodeados en el codigo).
  const adminEmail = process.env.SEED_ADMIN_EMAIL?.toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    throw new Error("Define SEED_ADMIN_EMAIL y SEED_ADMIN_PASSWORD en .env antes de correr el seed.");
  }
  const existente = await prisma.usuario.findUnique({ where: { email: adminEmail } });
  if (!existente) {
    await prisma.usuario.create({
      data: {
        nombre: "Héctor Rentería",
        email: adminEmail,
        passwordHash: hashPassword(adminPassword),
        rol: "admin",
        permisos: "",
        activo: true,
      },
    });
    console.log(`✔ Admin creado: ${adminEmail} (cambia la contraseña al entrar)`);
  } else {
    console.log(`· Admin ya existe: ${adminEmail}`);
  }

  // ── Almacenes ──────────────────────────────────────────────────
  for (const [codigo, zona, capacidad] of ALMACENES) {
    await prisma.almacen.upsert({
      where: { codigo },
      create: {
        codigo,
        zona,
        capacidadPallets: capacidad,
        nombre: codigo === "5322" ? "Tacámbaro / Berry Wonder" : null,
        updatedBy: "seed",
      },
      // No pisar capacidades editadas por el usuario en corridas posteriores.
      update: {},
    });
  }
  console.log(`✔ ${ALMACENES.length} almacenes verificados`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
