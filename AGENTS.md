<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# BP Materiales & Planeación

ERP cloud de Berries Paradise para materiales, MRP, planeación e inventarios.
Migración del dashboard HTML generado por Python (ver plan y fuentes en
`C:\OD\OneDrive - Berries Paradise\Documentos\Dashboards\General\Materiales & Planeacion`).

- Stack: Next.js 16 (App Router, TS) + Prisma 7 + Postgres (Supabase) + Tailwind 4 + exceljs + @vercel/blob
- Patrón copiado de NIPA ERP (`C:\Users\HectorFranciscoRente\NIPA\nipa-erp`)
- Auth propia: scrypt + cookie httpOnly + tabla Sesion; permisos por módulo en CSV (`src/lib/modulos.ts`)
- Lógica de negocio a portar (Fase 2): `_Sistema/src_decrypted.py` del proyecto original
- Roles: admin, compras, planeacion, almacen
- Comandos: `npm run dev` · `npx prisma migrate dev` · `npx prisma db seed`
