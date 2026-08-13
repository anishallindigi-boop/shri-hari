import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { BlogModel } from "@/lib/models";
import { serializeBlog } from "@/lib/serializers";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const body = await request.json();
  await connectMongo();
  const blog = await BlogModel.findOneAndUpdate(
    { slug: id },
    { ...body, slug: id },
    { new: true, runValidators: true }
  );

  if (!blog) {
    return Response.json({ error: "Blog not found or static blog cannot be edited." }, { status: 404 });
  }

  return Response.json(serializeBlog(blog));
}

export async function DELETE(_request: Request, { params }: Params) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  await connectMongo();
  const blog = await BlogModel.findOneAndDelete({ slug: id });

  if (!blog) {
    return Response.json({ error: "Blog not found or static blog cannot be deleted." }, { status: 404 });
  }

  return Response.json({ ok: true });
}
