"use client";
import { useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError("Credenciales inválidas");
      setLoading(false);
      return;
    }

    const session = await getSession();

    if (session?.user.role === "agent") {
      router.push("/dashboardAgent");
    } else {
      router.push("/dashboard");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-base-200 font-sans">
      {/* Left side - Decorative */}
      <div className="hidden lg:flex w-1/2 bg-linear-to-br from-primary-600 to-secondary-500 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
        <div className="relative z-10 text-white text-center p-12 glass-panel rounded-3xl mx-16">
          <h1 className="text-5xl font-bold mb-6">Blabs</h1>
          <p className="text-xl opacity-90">
            Análisis comportamental potenciado por IA para un futuro más claro.
          </p>
        </div>
        {/* Animated circles bg */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <div className="absolute inset-0 z-0 bg-linear-to-tr from-blue-50 to-purple-50 opacity-50"></div>
        <div className="card w-full max-w-md bg-base-100 shadow-xl z-10 glass-panel border-none">
          <div className="card-body">
            <h2 className="card-title text-3xl font-bold text-center mb-2 text-gray-800">
              Bienvenido de nuevo
            </h2>
            <p className="text-gray-500 text-center mb-6">
              Acceda a su panel de control
            </p>

            {error && (
              <div role="alert" className="alert alert-error mb-4 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email</span>
                </label>
                <label className="input input-bordered flex items-center gap-2 focus-within:outline-primary-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-4 h-4 opacity-70"
                  >
                    <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                    <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
                  </svg>
                  <input
                    type="text"
                    className="grow"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Contraseña</span>
                </label>
                <label className="input input-bordered flex items-center gap-2 focus-within:outline-primary-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-4 h-4 opacity-70"
                  >
                    <path
                      fillRule="evenodd"
                      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <input
                    type="password"
                    className="grow"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </label>
              </div>
              <div className="form-control mt-6">
                <button
                  type="submit"
                  className="btn btn-primary text-white text-lg bg-linear-to-r from-primary-500 to-primary-600 border-none shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="loading loading-spinner text-white"></span>
                  ) : (
                    "Ingresar"
                  )}
                </button>
              </div>
            </form>

            {/* Mock Credentials Hint */}
            <div className="mt-4 p-3 bg-base-200 rounded-lg text-xs text-center opacity-70">
              <p className="font-bold">Credenciales de prueba:</p>
              <div className="flex justify-around mt-1">
                <div>
                  <span className="block font-semibold">Admin</span>
                  admin@blabs.com / password123
                </div>
                <div>
                  <span className="block font-semibold">Cliente</span>
                  client@blabs.com / password123
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
