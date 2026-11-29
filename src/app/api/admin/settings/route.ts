import { NextRequest } from "next/server";
import { GET as handleGet, POST as handlePost, PUT as handlePut } from "@/app/api/settings/route";

export const dynamic = "force-dynamic";

export async function GET() {
  return handleGet();
}

export async function POST(req: NextRequest) {
  return handlePost(req);
}

export async function PUT(req: NextRequest) {
  return handlePut(req);
}
