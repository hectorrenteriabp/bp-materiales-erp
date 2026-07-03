"use client";

import Link from "next/link";
import { useState } from "react";
import { Field, Input, Select, SubmitButton } from "@/components/form";
import { Card } from "@/components/ui";
import { modulos, PERMISOS_DEFAULT } from "@/lib/modulos";

type Usuario = {
  nombre: string;
  email: string;
  rol: string;
  permisos: string;
  activo: boolean;
};

export default function UsuarioForm({
  action,
  usuario,
}: {
  action: (fd: FormData) => Promise<void>;
  usuario?: Usuario;
}) {
  const [rol, setRol] = useState(usuario?.rol ?? "almacen");
  // Al editar se muestran los permisos guardados; al crear, los default del rol.
  const [permisosSel, setPermisosSel] = useState<string[]>(
    usuario
      ? (usuario.permisos ?? "").split(",").map((s) => s.trim()).filter(Boolean)
      : PERMISOS_DEFAULT["almacen"] ?? []
  );

  function cambiarRol(nuevo: string) {
    setRol(nuevo);
    if (!usuario) setPermisosSel((PERMISOS_DEFAULT[nuevo] ?? []) as string[]);
  }

  function togglePermiso(key: string) {
    setPermisosSel((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]
    );
  }

  return (
    <form action={action}>
      <Card className="p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Nombre *"><Input name="nombre" required defaultValue={usuario?.nombre} /></Field>
          <Field label="Correo *"><Input name="email" type="email" required defaultValue={usuario?.email} /></Field>
          <Field label={usuario ? "Nueva contraseña (dejar vacío para no cambiar)" : "Contraseña *"}>
            <Input name="password" type="password" required={!usuario} placeholder="••••••••" />
          </Field>
          <Field label="Rol / Área">
            <Select name="rol" value={rol} onChange={(e) => cambiarRol(e.target.value)}>
              <option value="almacen">Almacén</option>
              <option value="compras">Compras</option>
              <option value="planeacion">Planeación</option>
              <option value="admin">Administrador (acceso total)</option>
            </Select>
          </Field>
          <Field label="Estado">
            <Select name="activo" defaultValue={usuario ? String(usuario.activo) : "true"}>
              <option value="true">Activo</option>
              <option value="false">Inactivo</option>
            </Select>
          </Field>
        </div>

        {rol !== "admin" && (
          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Módulos permitidos
              <span className="ml-2 font-normal normal-case text-slate-400">
                (precargados según el rol; ajústalos si este usuario necesita más o menos)
              </span>
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {modulos.map((m) => (
                <label key={m.key} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <input
                    type="checkbox" name="permisos" value={m.key}
                    checked={permisosSel.includes(m.key)}
                    onChange={() => togglePermiso(m.key)}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600"
                  />
                  {m.label}
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <SubmitButton>Guardar</SubmitButton>
          <Link href="/usuarios" className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancelar</Link>
        </div>
      </Card>
    </form>
  );
}
