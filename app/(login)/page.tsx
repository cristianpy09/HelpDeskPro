"use client";
import bcrypt from "bcryptjs";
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
    <div className="bg-white flex justify-center items-center min-h-screen">
      <section className="bg-gray-100 flex flex-col justify-center items-center p-5 rounded-xl">
        <h1 className="text-2xl font-bold mb-4">Login</h1>

        {error && <p className="text-red-500">{error}</p>}

        <form className="flex flex-col gap-3 w-64" onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            className="bg-gray-200 border p-2 rounded"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            className="bg-gray-200 border p-2 rounded"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="p-2 mt-3 bg-blue-300 rounded-2xl cursor-pointer disabled:opacity-50"
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </section>
    </div>
  );
}
