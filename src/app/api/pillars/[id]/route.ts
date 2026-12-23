import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleApiError, revalidateSite } from "@/lib/api-helpers";
import { withAdminDeleteAuth, withAdminWriteAuth } from "@/lib/server-auth";
import { getZodErrorMessage, pillarPatchSchema } from "@/lib/validation";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const pillar = await prisma.featurePillar.findUnique({ where: { id } });

    if (!pillar) {
      return NextResponse.json({ error: "Pillar not found." }, { status: 404 });
    }

    return NextResponse.json(pillar);
  } catch (error) {
    return handleApiError(error);
  }
}

export const PATCH = withAdminWriteAuth<{ id: string }>(
  async (request, { params }) => {
    try {
      const { id } = params;
      const body = await request.json();
      const parsed = pillarPatchSchema.safeParse(body);

      if (!parsed.success) {
        return NextResponse.json(
          { error: getZodErrorMessage(parsed.error) },
          { status: 400 }
        );
      }

      const updated = await prisma.featurePillar.update({
        where: { id },
        data: parsed.data,
      });

      revalidateSite();
      return NextResponse.json(updated);
    } catch (error) {
      return handleApiError(error);
    }
  }
);

export const DELETE = withAdminDeleteAuth<{ id: string }>(
  async (_request, { params }) => {
    try {
      const { id } = params;
      await prisma.featurePillar.delete({ where: { id } });
      revalidateSite();
      return NextResponse.json({ deleted: true, id });
    } catch (error) {
      return handleApiError(error);
    }
  }
);
