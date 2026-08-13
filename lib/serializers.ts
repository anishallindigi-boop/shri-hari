import type { HydratedDocument } from "mongoose";
import type { BlogDocument } from "./models";

type Serialized<T> = Omit<T, "_id"> & {
  id: string;
  createdAt?: string;
  updatedAt?: string;
};

export function serializeDocument<T extends { _id: unknown; createdAt?: Date; updatedAt?: Date }>(
  doc: HydratedDocument<T>
): Serialized<T> {
  const object = doc.toObject({ flattenObjectIds: true, versionKey: false }) as unknown as {
    _id: unknown;
    createdAt?: Date;
    updatedAt?: Date;
    [key: string]: unknown;
  };

  return ({
    ...object,
    id: String(object._id),
    _id: undefined,
    createdAt: object.createdAt?.toISOString?.() || object.createdAt,
    updatedAt: object.updatedAt?.toISOString?.() || object.updatedAt,
  } as unknown) as Serialized<T>;
}

export function serializeBlog(doc: HydratedDocument<BlogDocument>) {
  const blog = serializeDocument(doc) as ReturnType<typeof serializeDocument<BlogDocument>> & { slug: string };
  return {
    ...blog,
    id: blog.slug,
  };
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
