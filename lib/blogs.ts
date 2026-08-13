import { connectMongo, hasMongoUri } from "./mongodb";
import { BlogModel } from "./models";
import { serializeBlog } from "./serializers";

export type BlogView = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  imageId?: string | null;
  readTime: string;
  createdAt?: string;
  updatedAt?: string;
};

export async function getBlogs(): Promise<BlogView[]> {
  return hasMongoUri()
    ? (await connectMongo(), (await BlogModel.find().sort({ createdAt: -1 })).map(serializeBlog) as BlogView[])
    : [];
}

export async function getBlogById(id: string) {
  const blogs = await getBlogs();
  return blogs.find((blog) => blog.id === id);
}
