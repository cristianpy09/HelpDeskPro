"use client";

import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function page() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };
  return (
    <div className="bg-white flex justify-center items-center">
      <section className="bg-gray-100 flex flex-col justify-center items-center mt-80 p-5 rounded-xl">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3" action="">
          <label htmlFor="">User</label>
          <input
            className="bg-gray-200 border "
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <label htmlFor="">password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="bg-gray-200 border "
            type="password"
            value={password}
          />
          <button type="submit" className="p-2 mt-3 bg-blue-300 rounded-2xl cursor-pointer">
            Ingresar
          </button>
        </form>
      </section>
    </div>
  );
}
