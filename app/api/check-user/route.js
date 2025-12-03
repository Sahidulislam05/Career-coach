// app/api/check-user/route.js
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export async function GET(req) {
  const user = await currentUser({ req });

  if (!user) return NextResponse.json(null);

  const exists = await db.user.findUnique({
    where: { clerkUserId: user.id },
  });

  if (!exists) {
    await db.user.create({
      data: {
        clerkUserId: user.id,
        name: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
        email: user.emailAddresses[0]?.emailAddress ?? "",
        imageUrl: user.imageUrl ?? null,
      },
    });
  }

  return NextResponse.json({ ok: true });
}
