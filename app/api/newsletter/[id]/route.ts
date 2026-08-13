import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { NewsletterModel } from "@/lib/models";

type Params = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, { params }: Params) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  await connectMongo();
  const subscriber = await NewsletterModel.findByIdAndDelete(id);

  if (!subscriber) {
    return Response.json({ error: "Subscriber not found." }, { status: 404 });
  }

  return Response.json({ ok: true });
}
