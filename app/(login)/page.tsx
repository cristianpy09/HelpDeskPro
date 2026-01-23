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
      setError("Invalid Credentials");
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
    <div className="flex min-h-screen bg-[#e5e5e5] font-mono">
      {/* Left side - Brutalist Branding */}
      <div className="hidden lg:flex w-1/2 bg-[#f97316] relative items-center justify-center border-r-4 border-black">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
        <div className="bg-white p-12 border-4 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] text-center max-w-lg transform -rotate-2">
          <div className="w-24 h-24 bg-black mx-auto mb-6 flex items-center justify-center">
            <span className="text-white text-5xl font-black">tE</span>
          </div>
          <h1 className="text-6xl font-black text-black mb-4 uppercase tracking-tighter">
            ticketsEasy
          </h1>
          <p className="text-xl text-black font-bold uppercase border-t-4 border-black pt-4">
            No_Nonsense Ticket Management.
          </p>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#fdfbf7]">
        <div className="w-full max-w-md">
          <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
            <h2 className="text-3xl font-black text-black uppercase mb-2 border-b-4 border-black inline-block pb-1">
              System_Access
            </h2>
            <p className="text-gray-600 mb-8 font-bold">
              Enter credentials to proceed.
            </p>

            {error && (
              <div className="bg-red-100 border-2 border-red-500 text-red-600 px-4 py-3 font-bold mb-6 flex items-center gap-3">
                <span>[ERROR]:</span> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-black text-black uppercase">
                  Email_Address
                </label>
                <input
                  type="email"
                  className="w-full bg-gray-50 border-2 border-black p-3 focus:bg-white focus:translate-x-1 focus:translate-y-1 focus:shadow-[4px_4px_0px_0px_#000] transition-all outline-none"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-black uppercase">
                  Passcode
                </label>
                <input
                  type="password"
                  className="w-full bg-gray-50 border-2 border-black p-3 focus:bg-white focus:translate-x-1 focus:translate-y-1 focus:shadow-[4px_4px_0px_0px_#000] transition-all outline-none"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 text-white text-xl font-black uppercase bg-black border-2 border-black shadow-[4px_4px_0px_0px_#888] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all mt-4"
                disabled={loading}
              >
                {loading ? "AUTHENTICATING..." : "ENTER_SYSTEM ->"}
              </button>
            </form>

            {/* Test Credentials - Brutalist */}
            <div className="mt-8 pt-6 border-t-4 border-black border-dashed">
              <p className="text-xs font-black uppercase text-center mb-4 bg-black text-white inline-block px-2 mx-auto block w-max">
                Debug_Users
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="p-3 border-2 border-black bg-gray-100 cursor-pointer hover:bg-black hover:text-white transition-colors text-center group"
                  onClick={() => {
                    setEmail("admin@blabs.com");
                    setPassword("password123");
                  }}
                >
                  <span className="block font-black text-sm mb-1 uppercase">
                    Agent
                  </span>
                  <span className="text-[10px] font-mono group-hover:text-gray-300">
                    admin@blabs.com
                  </span>
                </div>
                <div
                  className="p-3 border-2 border-black bg-gray-100 cursor-pointer hover:bg-black hover:text-white transition-colors text-center group"
                  onClick={() => {
                    setEmail("client@blabs.com");
                    setPassword("password123");
                  }}
                >
                  <span className="block font-black text-sm mb-1 uppercase">
                    Client
                  </span>
                  <span className="text-[10px] font-mono group-hover:text-gray-300">
                    client@blabs.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
