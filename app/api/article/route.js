import { NextResponse } from "next/server";
import { article } from "@/lib/article";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json(article, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" }
  });
}
