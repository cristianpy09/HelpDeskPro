import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface User extends DefaultUser {
    role: "client" | "agent";
  }

  interface Session extends DefaultSession {
    user: {
      id: string;
      email: string;
      role: "client" | "agent";
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    email: string;
    role: "client" | "agent";
  }
}
