import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { AppointmentModel } from "@/lib/models";
import { serializeDocument } from "@/lib/serializers";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await connectMongo();
  const appointments = await AppointmentModel.find().sort({ createdAt: -1 });
  return Response.json(appointments.map(serializeDocument));
}

export async function POST(request: Request) {
  const body = await request.json();
  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const date = String(body.date || "").trim();
  const department = String(body.department || "").trim();

  if (!name || !phone || !date || !department) {
    return Response.json({ error: "Name, phone, date, and department are required." }, { status: 400 });
  }

  await connectMongo();
  const appointment = await AppointmentModel.create({
    name,
    phone,
    date,
    department,
    message: String(body.message || "").trim(),
  });

  return Response.json(serializeDocument(appointment), { status: 201 });
}
