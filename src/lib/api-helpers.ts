import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { getAdminPath } from "@/lib/admin-path";

export function revalidateSite() {
  const adminPath = getAdminPath();
  revalidatePath("/");
  revalidatePath("/admin");
  if (adminPath !== "/admin") {
    revalidatePath(adminPath);
  }
  revalidatePath("/sitemap.xml");
}

export function handleApiError(error: unknown) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      const target = Array.isArray(error.meta?.target)
        ? error.meta.target.join(", ")
        : "field";
      return NextResponse.json(
        { error: `A record with that unique ${target} already exists.` },
        { status: 409 }
      );
    }
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }
  }

  console.error("API Error:", error);
  return NextResponse.json(
    { error: "Internal server error." },
    { status: 500 }
  );
}
