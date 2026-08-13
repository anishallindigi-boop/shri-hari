import { promises as fs } from "fs";
import path from "path";
import { Readable } from "stream";
import multer from "multer";
import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { UploadModel } from "@/lib/models";
import { serializeDocument } from "@/lib/serializers";

export const runtime = "nodejs";

type MulterRequest = Readable & {
  headers: Record<string, string>;
  method: string;
  url: string;
  file?: Express.Multer.File;
};

const storage = multer.diskStorage({
  destination: async (_req, _file, cb) => {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname) || ".jpg";
    const filename = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${extension}`;
    cb(null, filename);
  },
});

const upload = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new Error("Please upload a valid image file."));
      return;
    }

    cb(null, true);
  },
});

async function parseMulterRequest(request: Request) {
  const buffer = Buffer.from(await request.arrayBuffer());
  const stream = Readable.from(buffer) as MulterRequest;
  stream.headers = Object.fromEntries(request.headers.entries());
  stream.method = request.method;
  stream.url = "/api/uploads";

  await new Promise<void>((resolve, reject) => {
    upload.single("image")(stream as never, {} as never, (error: unknown) => {
      if (error) reject(error);
      else resolve();
    });
  });

  return stream;
}

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await connectMongo();
  const uploads = await UploadModel.find().sort({ createdAt: -1 });
  return Response.json(uploads.map(serializeDocument));
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await connectMongo();
  const parsedRequest = await parseMulterRequest(request);
  const file = parsedRequest.file;

  if (!file) {
    return Response.json({ error: "Please upload a valid image file." }, { status: 400 });
  }

  const image = await UploadModel.create({
    filename: file.filename,
    originalName: file.originalname,
    url: `/uploads/${file.filename}`,
    size: file.size,
    type: file.mimetype,
  });

  return Response.json(serializeDocument(image), { status: 201 });
}
