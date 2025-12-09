// app/api/createUser/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/app/libs/dbConnect";
import User from "@/app/models/user";

export async function POST() {
  await dbConnect();

  const hashedPassword = await bcrypt.hash("123456", 10);

  const newUser = await User.create({
    name: "Admin",
    email: "user@mail.com",
    role: "client", // O client
    password: hashedPassword,
  });

  return NextResponse.json(newUser);
}
