import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { ContactModel } from "@/lib/models";
import { serializeDocument } from "@/lib/serializers";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await connectMongo();
  const contacts = await ContactModel.find().sort({ createdAt: -1 });
  return Response.json(contacts.map(serializeDocument));
}

export async function POST(request: Request) {
  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !phone || !subject || !message) {
    return Response.json({ error: "All contact fields are required." }, { status: 400 });
  }

  await connectMongo();
  const contact = await ContactModel.create({
    name,
    email,
    phone,
    subject,
    message,
  });

  return Response.json(serializeDocument(contact), { status: 201 });
}
