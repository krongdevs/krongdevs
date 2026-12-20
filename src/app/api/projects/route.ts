import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getProjects } from "@/lib/queries";
import { handleApiError, revalidateSite } from "@/lib/api-helpers";
import { getZodErrorMessage, projectInputSchema } from "@/lib/validation";

export async function GET() {
  try {
    const projects = await getProjects();
    return NextResponse.json(projects);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = projectInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: getZodErrorMessage(parsed.error) },
        { status: 400 }
      );
    }

    const created = await prisma.project.create({
      data: parsed.data,
    });

    revalidateSite();
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
