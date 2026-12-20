import { NextResponse } from "next/server";
import { getCategories, getPublicProjects } from "@/lib/store";

export async function GET() {
  try {
    const [projects, categories] = await Promise.all([
      getPublicProjects(),
      getCategories(),
    ]);
    return NextResponse.json({ projects, categories });
  } catch (err) {
    console.error("Public projects GET error:", err);
    return NextResponse.json(
      { error: "Unable to load portfolio projects." },
      { status: 500 }
    );
  }
}
