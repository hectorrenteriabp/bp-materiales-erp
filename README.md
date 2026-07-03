# 🍓 BP Materiales & Planeación

ERP cloud de **Berries Paradise** para el control de materiales, plan MRP,
planeación de producción e inventarios. Reemplaza el dashboard HTML generado
por Python local (`BP_Dashboard_Unificado.html` + `.bat` + GitHub Pages).

## Stack

- **Next.js 16** (App Router, TypeScript) — mismo patrón que NIPA ERP
- **Prisma 7 + PostgreSQL** (Supabase)
- **Tailwind 4** con paleta corporativa BP (púrpura `#6B1FA2`, rojo `#C8102E`, dorado `#F5A800`)
- **exceljs + @vercel/blob** — carga de `Referencia_Inventario_BP.xlsx` (~15MB) desde el navegador
- Deploy en **Vercel**

## Configuración inicial

1. Copia `.env.local.example` como `.env` y llena:
   - `DATABASE_URL` / `DIRECT_URL`: Supabase → Settings → Database → Connection string
     (pooler transacciones 6543 para runtime, sesión 5432 para migraciones)
   - `BLOB_READ_WRITE_TOKEN`: Vercel → Storage → Blob
2. Instala y prepara la base:
   ```bash
   npm install
   npm run db:setup   # migraciones + seed (admin + 18 almacenes)
   npm run dev
   ```
3. Entra con el admin del seed (`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`)
   y **cambia la contraseña** desde el módulo Usuarios.

## Roles y permisos

| Rol | Módulos por defecto |
|---|---|
| admin | Todos + administración de usuarios |
| compras | Tablero, MRP, Tracking, Histórico |
| planeacion | Tablero, MRP, Planeación, Six Pack, Histórico |
| almacen | Tablero, Inventarios, Capacidad, Tracking |

El admin ajusta los módulos de cada usuario en **Usuarios** (checkboxes por módulo).

## Fases de la migración

- [x] **Fase 0** — Infraestructura: auth, usuarios/permisos, almacenes, deploy
- [ ] **Fase 1** — Carga de Excel (Blob + exceljs, 11 hojas del maestro)
- [ ] **Fase 2** — Motor de cálculo TS (MRP, cobertura, planeación) + paridad golden-master
- [ ] **Fase 3** — UI módulo MRP Materiales (13 pestañas) + ediciones (tracking, cambios plan, capacidad)
- [ ] **Fase 4** — UI módulo Inventarios (9 pestañas)
- [ ] **Fase 5** — Histórico, exports, corrida en paralelo y retiro del flujo viejo

Plan completo y fuentes: carpeta original en OneDrive
(`Documentos\Dashboards\General\Materiales & Planeacion`), en especial
`_Sistema/BP_Dashboard_Memoria_Proyecto.md` y `_Sistema/src_decrypted.py`.
