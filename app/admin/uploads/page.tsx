'use client';

import { useCallback, useEffect, useState } from "react";

type Upload = {
  id: string;
  originalName: string;
  url: string;
  size: number;
};

export default function AdminUploadsPage() {
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [status, setStatus] = useState("");

  const loadUploads = useCallback(async () => {
    const response = await fetch("/api/uploads");
    setUploads(await response.json());
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    void loadUploads();
  }, [loadUploads]);

  async function uploadImage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/uploads", { method: "POST", body: formData });
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error || "Upload failed.");
      return;
    }

    event.currentTarget.reset();
    setStatus(`Uploaded: ${data.url}`);
    await loadUploads();
  }

  async function deleteImage(id: string) {
    const response = await fetch(`/api/uploads/${id}`, { method: "DELETE" });
    if (response.ok) {
      setStatus("Image deleted.");
      await loadUploads();
    }
  }

  return (
    <main className="min-h-screen pt-36 pb-20 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm mb-8">
          <h1 className="text-4xl font-black text-hospital-accent mb-6">Image Uploads</h1>
          <form onSubmit={uploadImage} className="flex flex-col sm:flex-row gap-4">
            <input name="image" type="file" accept="image/*" required className="flex-1 rounded-2xl bg-gray-50 px-4 py-3" />
            <button className="pill-button bg-hospital-primary text-white justify-center">Upload</button>
          </form>
          {status && <p className="text-sm font-semibold text-hospital-accent mt-4">{status}</p>}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {uploads.map((image) => (
            <div key={image.id} className="bg-white rounded-3xl p-4 shadow-sm">
              <img src={image.url} alt={image.originalName} className="aspect-square w-full rounded-2xl object-cover bg-gray-100" />
              <input readOnly value={image.url} className="w-full text-xs bg-gray-50 rounded-xl px-3 py-2 mt-3" />
              <button onClick={() => deleteImage(image.id)} className="mt-3 text-xs font-black uppercase text-red-600">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
