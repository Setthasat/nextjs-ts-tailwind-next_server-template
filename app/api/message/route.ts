import { NextResponse } from "next/server";

export async function GET() {
  const message = "NEXTJS + TS + TAILWIND + NEXT SERVER TEMPLATE";
  return NextResponse.json({ message });
}
