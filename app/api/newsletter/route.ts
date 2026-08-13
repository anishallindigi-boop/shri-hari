import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { NewsletterModel } from "@/lib/models";
import { serializeDocument } from "@/lib/serializers";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await connectMongo();
  const subscribers = await NewsletterModel.find().sort({ createdAt: -1 });
  return Response.json(subscribers.map(serializeDocument));
}

export async function POST(request: Request) {
  const body = await request.json();
  const email = String(body.email || "").trim().toLowerCase();

  if (!email || !email.includes("@")) {
    return Response.json({ error: "Valid email is required." }, { status: 400 });
  }

  await connectMongo();
  const subscriber = await NewsletterModel.findOneAndUpdate(
    { email },
    { email, source: String(body.source || "blogs").trim() },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return Response.json(serializeDocument(subscriber), { status: 201 });
}
