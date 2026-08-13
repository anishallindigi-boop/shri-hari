import { requireAdmin } from "@/lib/auth";
import { connectMongo, hasMongoUri } from "@/lib/mongodb";
import { BlogModel } from "@/lib/models";
import { serializeBlog, slugify } from "@/lib/serializers";

export async function GET() {
  const customBlogs = hasMongoUri()
    ? (await connectMongo(), (await BlogModel.find().sort({ createdAt: -1 })).map(serializeBlog))
    : [];

  return Response.json(customBlogs);
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const body = await request.json();
  const title = String(body.title || "").trim();
  const excerpt = String(body.excerpt || "").trim();
  const content = String(body.content || "").trim();
  const image = String(body.image || "").trim();

  if (!title || !excerpt || !content || !image) {
    return Response.json({ error: "Title, excerpt, content, and blog image are required." }, { status: 400 });
  }

  await connectMongo();
  const slug = slugify(body.slug || body.id || title);
  if (!slug) {
    return Response.json({ error: "Blog slug is required." }, { status: 400 });
  }

  const blog = await BlogModel.create({
    slug,
    title,
    excerpt,
    content,
    author: String(body.author || "Shree Hari Hospital").trim(),
    date: String(body.date || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })),
    category: String(body.category || "Health").trim(),
    image,
    imageId: body.imageId || null,
    readTime: String(body.readTime || "3 min read").trim(),
  }).catch((error: { code?: number }) => {
    if (error.code === 11000) return null;
    throw error;
  });

  if (!blog) {
    return Response.json({ error: "A blog with this slug already exists." }, { status: 409 });
  }

  return Response.json(serializeBlog(blog), { status: 201 });
}
