import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
    // const { message } = await request.json();
    // const response = await openai.chat.completions.create({
    //     model: "gpt-4o-mini",
    //     messages: [{ role: "user", content: message }],
    // });
    // return NextResponse.json({ message: response.choices[0].message.content });
    return NextResponse.json({
      status: "ok",
      message: "Hello, world!",
      users: [
        {
          id: "1",
          name: "John Doe",
          age: 18,
        }
      ]
    });
}