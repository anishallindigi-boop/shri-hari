'use client';

import { useCallback, useEffect, useState } from "react";

type Blog = {
  id: string;
  slug?: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  image: string;
  imageId?: string | null;
  readTime: string;
};

type BlogForm = {
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  image: string;
  imageId: string | null;
  readTime: string;
};

const emptyBlog: BlogForm = {
  title: "",
  excerpt: "",
  content: "",
  author: "",
  category: "",
  image: "",
  imageId: null,
  readTime: "",
};

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BlogForm>(emptyBlog);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  const loadBlogs = useCallback(async () => {
    const response = await fetch("/api/blogs");
    setBlogs(await response.json());
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    void loadBlogs();
  }, [loadBlogs]);

  async function saveBlog(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch(editingId ? `/api/blogs/${editingId}` : "/api/blogs", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await response.json();
    if (!response.ok) {
      setStatus(data.error || "Unable to save blog.");
      return;
    }

    setForm(emptyBlog);
    setEditingId(null);
    setStatus("Blog saved.");
    await loadBlogs();
  }

  async function uploadBlogImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatus("Uploading image...");
    const imageForm = new FormData();
    imageForm.append("image", file);

    const response = await fetch("/api/uploads", { method: "POST", body: imageForm });
    const data = await response.json();
    setUploading(false);

    if (!response.ok) {
      setStatus(data.error || "Image upload failed.");
      return;
    }

    setForm((current) => ({ ...current, image: data.url, imageId: data.id }));
    setStatus("Image uploaded. Now save the blog.");
  }

  async function deleteBlog(id: string) {
    const response = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    if (response.ok) {
      await loadBlogs();
      setStatus("Blog deleted.");
    } else {
      setStatus("Only admin-created blogs can be deleted.");
    }
  }

  return (
    <main className="min-h-screen pt-32 pb-20 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-8 grid lg:grid-cols-[460px_1fr] gap-8">
        <form onSubmit={saveBlog} className="bg-white p-8 rounded-3xl shadow-sm space-y-5 h-fit border border-gray-100">
          <div>
            <span className="micro-label !text-hospital-primary">Blog CRUD</span>
            <h1 className="text-3xl font-black text-hospital-accent mt-2">{editingId ? "Edit Blog" : "Create Blog"}</h1>
          </div>

          <div className="rounded-3xl bg-gray-50 p-4">
            {form.image ? (
              <img src={form.image} alt="Blog image preview" className="aspect-[16/9] w-full rounded-2xl object-cover bg-gray-100" />
            ) : (
              <div className="aspect-[16/9] w-full rounded-2xl bg-white border border-dashed border-gray-200 flex items-center justify-center text-sm font-semibold text-gray-400">
                Upload blog image
              </div>
            )}
            <input onChange={uploadBlogImage} type="file" accept="image/*" className="mt-4 w-full rounded-2xl bg-white px-4 py-3 text-sm" />
            {uploading && <p className="text-xs font-semibold text-hospital-primary mt-2">Uploading...</p>}
          </div>

          {(["title", "excerpt", "author", "category", "readTime"] as const).map((field) => (
            <input
              key={field}
              value={form[field]}
              onChange={(event) => setForm({ ...form, [field]: event.target.value })}
              placeholder={field}
              required
              className="w-full rounded-2xl bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-hospital-primary"
            />
          ))}
          <textarea
            value={form.content}
            onChange={(event) => setForm({ ...form, content: event.target.value })}
            placeholder="Blog content HTML"
            required
            rows={8}
            className="w-full rounded-2xl bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-hospital-primary"
          />
          <button className="pill-button bg-hospital-primary text-white justify-center w-full">Save Blog</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyBlog); }} className="pill-button bg-gray-100 justify-center w-full">Cancel</button>}
          {status && <p className="text-sm font-semibold text-hospital-accent">{status}</p>}
        </form>

        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-4xl font-black text-hospital-accent">Published Blogs</h2>
            <span className="micro-label">{blogs.length} total</span>
          </div>
          {!blogs.length && (
            <div className="bg-white p-10 rounded-3xl shadow-sm text-center text-gray-500">
              No blogs yet. Create your first blog from the form.
            </div>
          )}
          {blogs.map((blog) => (
            <article key={blog.id} className="bg-white p-6 rounded-3xl shadow-sm flex flex-col sm:flex-row gap-5 border border-gray-100">
              <img src={blog.image} alt="" className="w-28 h-24 rounded-2xl object-cover bg-gray-100" />
              <div className="flex-1">
                <div className="micro-label !text-hospital-primary">{blog.category}</div>
                <h3 className="font-black text-xl text-hospital-accent">{blog.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{blog.excerpt}</p>
                <div className="flex gap-3 mt-4">
                  <button onClick={() => { setEditingId(blog.id); setForm({ ...blog, imageId: blog.imageId || null }); }} className="text-xs font-black uppercase text-hospital-primary">Edit</button>
                  <button onClick={() => deleteBlog(blog.id)} className="text-xs font-black uppercase text-red-600">Delete</button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
