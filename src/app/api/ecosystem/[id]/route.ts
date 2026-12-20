import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleApiError, revalidateSite } from "@/lib/api-helpers";
import { ecosystemPatchSchema, getZodErrorMessage } from "@/lib/validation";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const item = await prisma.ecosystemItem.findUnique({ where: { id } });

    if (!item) {
      return NextResponse.json(
        { error: "Ecosystem item not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(item);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = ecosystemPatchSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: getZodErrorMessage(parsed.error) },
        { status: 400 }
      );
    }

    const updated = await prisma.ecosystemItem.update({
      where: { id },
      data: parsed.data,
    });

    revalidateSite();
    return NextResponse.json(updated);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.ecosystemItem.delete({ where: { id } });
    revalidateSite();
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    return handleApiError(error);
  }
}
