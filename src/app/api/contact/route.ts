import { z } from "zod";
import { deliverContact } from "@/lib/contact";

export const runtime = "nodejs";

const contactRequest = z.object({
  name: z.string(),
  email: z.string(),
  subject: z.string().optional(),
  message: z.string(),
  website: z.string().optional(),
});

export async function POST(request: Request) {
  const payload = contactRequest.safeParse(await request.json().catch(() => null));
  if (!payload.success) return Response.json({ error: "Enter your name, email and message." }, { status: 400 });
  if (payload.data.website) return Response.json({ success: true });

  const result = await deliverContact(payload.data, request.headers);
  if (result.error) return Response.json({ error: result.error }, { status: result.status });
  return Response.json({ success: true });
}
