import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { DOCS_TAG } from "@/lib/cms";

/**
 * Sanity webhook: called when content is published, so the docs refresh.
 * The request is signed with SANITY_REVALIDATE_SECRET; unsigned calls are rejected.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("Webhook secret not configured", { status: 500 });

  const { isValidSignature } = await parseBody(req, secret);
  if (!isValidSignature) return new Response("Invalid signature", { status: 401 });

  // expire: 0 drops the old content now instead of serving it once more.
  revalidateTag(DOCS_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
