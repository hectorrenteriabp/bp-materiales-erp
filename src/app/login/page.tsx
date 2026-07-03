import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-800 via-brand-600 to-bpred-600 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-white text-3xl">🍓</span>
          <h1 className="mt-3 text-xl font-bold text-white">Berries Paradise</h1>
          <p className="text-sm text-brand-100">Materiales & Planeación</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <h2 className="mb-4 text-center text-sm font-semibold text-slate-700">Iniciar sesión</h2>
          <LoginForm redirectTo={redirect ?? "/"} />
        </div>
        <p className="mt-4 text-center text-xs text-brand-100">BP Materiales v1.0</p>
      </div>
    </div>
  );
}
