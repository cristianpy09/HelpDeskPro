// app/api/auth/login/route.ts
import dbConnect from "@/app/libs/dbConnect";
import User from "@/app/models/user";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { email, password } = await req.json();

    const user = await User.findOne({ email, password }); // comparación directa
    if (!user) {
      return NextResponse.json(
        { error: "Usuario o contraseña incorrecta" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      id: user._id,
      name: user.name,
      role: user.role,
      email: user.email,
    });
  } catch (err) {
    return NextResponse.json({ error: "Error del servidor" }, { status: 500 });
  }
}
