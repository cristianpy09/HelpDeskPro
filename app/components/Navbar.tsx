"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

export default function Navbar({ role }: { role?: "client" | "agent" }) {
  const pathname = usePathname();

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
  };

  const isActive = (path: string) =>
    pathname === path ? "bg-black text-white" : "text-black hover:bg-gray-200";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fdfbf7] border-b-4 border-black h-20 px-6 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-orange-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
        <span className="text-2xl font-black tracking-tighter text-black">
          ticketsEasy
        </span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-4">
        <Link
          href={role === "agent" ? "/dashboardAgent" : "/dashboard"}
          className={`px-6 py-2 border-2 border-black font-bold uppercase transition-transform active:translate-y-1 active:translate-x-1 active:shadow-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${isActive(role === "agent" ? "/dashboardAgent" : "/dashboard")}`}
        >
          Dashboard
        </Link>
        <Link
          href="#"
          className={`px-6 py-2 border-2 border-black font-bold uppercase transition-transform active:translate-y-1 active:translate-x-1 active:shadow-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${isActive("/settings")}`}
        >
          Settings
        </Link>
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end hidden sm:flex">
          <span className="text-sm font-bold text-black uppercase">
            {role === "agent" ? "Agent Portal" : "Client Portal"}
          </span>
        </div>
        <button
          onClick={handleSignOut}
          className="px-6 py-2 cursor-pointer bg-red-600 text-white font-bold uppercase border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
