import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({ revalidated: true });
  } catch (error) {
    return NextResponse.json(
      { revalidated: false, error: error instanceof Error ? error.message : "Failed to revalidate" },
      { status: 500 }
    );
  }
}
