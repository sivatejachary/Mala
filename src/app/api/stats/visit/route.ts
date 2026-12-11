import { jsonOk } from "@/lib/server/http";
import { incrementVisitorCount } from "@/lib/server/repositories";

export const runtime = "nodejs";

export async function POST() {
  const visitors = incrementVisitorCount();
  return jsonOk({ visitors });
}
