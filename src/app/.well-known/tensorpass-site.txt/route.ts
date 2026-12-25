import { TENSORPASS_SITE_KEY } from "@/lib/ai/site-key";

export const dynamic = "force-static";

export function GET() {
  return new Response(`tensorpass-key=${TENSORPASS_SITE_KEY}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
