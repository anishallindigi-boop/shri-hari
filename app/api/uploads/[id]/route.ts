import { promises as fs } from "fs";
import path from "path";
import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { UploadModel } from "@/lib/models";

type Params = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, { params }: Params) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  await connectMongo();
  const image = await UploadModel.findByIdAndDelete(id);

  if (!image) {
    return Response.json({ error: "Image not found." }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), "public", "uploads", image.filename);
  await fs.rm(filePath, { force: true });

  return Response.json({ ok: true });
}
