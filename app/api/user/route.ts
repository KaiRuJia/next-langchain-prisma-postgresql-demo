import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  return NextResponse.json({
    status: 200,
    message: "success",
    data: {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
    },
  });
}

export async function POST() {
  await prisma.user.create({
    data: {
      name: '张三',
      age: 25,
      password: '123456'
    },
  })
  return NextResponse.json({
    status: "ok",
    message: "成功"
  })
}