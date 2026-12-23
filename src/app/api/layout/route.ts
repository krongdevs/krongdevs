import { NextResponse } from "next/server";
import { getShowcaseLayout, saveShowcaseLayout } from "@/lib/queries";
import { handleApiError, revalidateSite } from "@/lib/api-helpers";
import { withAdminWriteAuth } from "@/lib/server-auth";
import { getZodErrorMessage, showcaseLayoutSchema } from "@/lib/validation";

export async function GET() {
  try {
    const layout = await getShowcaseLayout();
    return NextResponse.json(layout);
  } catch (error) {
    return handleApiError(error);
  }
}

export const PATCH = withAdminWriteAuth(async (request) => {
  try {
    const body = await request.json();
    const parsed = showcaseLayoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: getZodErrorMessage(parsed.error) },
        { status: 400 }
      );
    }

    const saved = await saveShowcaseLayout(parsed.data);
    revalidateSite();
    return NextResponse.json(saved);
  } catch (error) {
    return handleApiError(error);
  }
});
