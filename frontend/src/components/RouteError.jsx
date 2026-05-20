import { Link, useRouteError } from "react-router-dom";

export default function RouteError() {
  const error = useRouteError();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
      <div className="max-w-xl rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center">
        <h1 className="text-3xl font-black text-white">Something went wrong</h1>
        <p className="mt-3 text-red-300">
          {error?.message || "Unexpected application error"}
        </p>
        <Link
          to="/login"
          className="mt-6 inline-block rounded-2xl bg-emerald-400 px-6 py-3 font-bold text-slate-950"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}
