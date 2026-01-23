import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
// import dbConnect from "@/app/libs/dbConnect";
// import User from "@/app/models/user";
// import bcrypt from "bcryptjs";
import { MockDB } from "@/app/libs/mockData";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Correo", type: "text" },
        password: { label: "Contraseña", type: "password" },
      },
      async authorize(credentials) {
        // await dbConnect();

        // const user = await User.findOne({ email: credentials?.email });
        const user = await MockDB.findUserByEmail(credentials?.email || "");
        if (!user) return null;

        // const isValid = await bcrypt.compare(credentials!.password, user.password);
        const isValid = credentials!.password === user.password; 
        if (!isValid) return null;

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role as "client" | "agent",
        };
      }
    })
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    }
  },

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  }
});

export { handler as GET, handler as POST };
