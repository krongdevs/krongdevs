import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getTeamMembers } from "@/lib/queries";
import { handleApiError, revalidateSite } from "@/lib/api-helpers";
import { withAdminWriteAuth } from "@/lib/server-auth";
import { getZodErrorMessage, teamMemberInputSchema } from "@/lib/validation";

export async function GET() {
  try {
    const members = await getTeamMembers();
    return NextResponse.json(members);
  } catch (error) {
    return handleApiError(error);
  }
}

export const POST = withAdminWriteAuth(async (request) => {
  try {
    const body = await request.json();
    const parsed = teamMemberInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: getZodErrorMessage(parsed.error) },
        { status: 400 }
      );
    }

    const created = await prisma.teamMember.create({ data: parsed.data });
    revalidateSite();
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
});
