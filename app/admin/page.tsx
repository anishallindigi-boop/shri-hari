import Link from "next/link";
import { connectMongo } from "@/lib/mongodb";
import { AppointmentModel, BlogModel, ContactModel, NewsletterModel, UploadModel } from "@/lib/models";
import { serializeBlog, serializeDocument } from "@/lib/serializers";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await connectMongo();
  const [appointments, contacts, blogs, uploads, newsletters, recentAppointments, recentContacts, recentBlogs, recentSubscribers] = await Promise.all([
    AppointmentModel.countDocuments(),
    ContactModel.countDocuments(),
    BlogModel.countDocuments(),
    UploadModel.countDocuments(),
    NewsletterModel.countDocuments(),
    AppointmentModel.find().sort({ createdAt: -1 }).limit(5),
    ContactModel.find().sort({ createdAt: -1 }).limit(5),
    BlogModel.find().sort({ createdAt: -1 }).limit(5),
    NewsletterModel.find().sort({ createdAt: -1 }).limit(5),
  ]);

  const cards = [
    { label: "Appointments", value: appointments, href: "/admin/submissions" },
    { label: "Messages", value: contacts, href: "/admin/submissions" },
    { label: "Blogs", value: blogs, href: "/admin/blogs" },
    { label: "Images", value: uploads, href: "/admin/uploads" },
    { label: "Newsletter", value: newsletters, href: "/admin/submissions" },
  ];
  const appointmentRows = recentAppointments.map(serializeDocument) as { id: string; name: string; phone: string; date: string; department: string }[];
  const contactRows = recentContacts.map(serializeDocument) as { id: string; name: string; subject: string; phone: string }[];
  const blogRows = recentBlogs.map(serializeBlog) as { id: string; title: string; category: string; image: string }[];
  const subscriberRows = recentSubscribers.map(serializeDocument) as { id: string; email: string }[];

  return (
    <main className="min-h-screen pt-32 pb-20 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="micro-label !text-hospital-primary">Admin Dashboard</span>
            <h1 className="text-5xl font-black text-hospital-accent mt-3">Hospital Control Panel</h1>
          </div>
          <form action="/api/auth/logout" method="post">
            <button className="pill-button bg-hospital-accent text-white">Logout</button>
          </form>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {cards.map((card) => (
            <Link key={card.label} href={card.href} className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 hover:border-hospital-primary transition-colors">
              <div className="text-5xl font-black text-hospital-primary">{card.value}</div>
              <div className="micro-label mt-4">{card.label}</div>
            </Link>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <Link href="/admin/blogs" className="pill-button bg-hospital-primary text-white justify-center">Blog CRUD</Link>
          <Link href="/admin/uploads" className="pill-button bg-hospital-accent text-white justify-center">Image Uploads</Link>
          <Link href="/admin/submissions" className="pill-button bg-white text-hospital-accent justify-center border border-gray-200">View Submissions</Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-10">
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-hospital-accent mb-6">Recent Appointments</h2>
            <div className="space-y-4">
              {appointmentRows.map((item) => (
                <div key={item.id} className="rounded-2xl bg-gray-50 p-4">
                  <div className="font-black">{item.name} - {item.phone}</div>
                  <div className="text-sm text-gray-500">{item.department} | {item.date}</div>
                </div>
              ))}
              {!appointmentRows.length && <p className="text-gray-400">No appointment data yet.</p>}
            </div>
          </section>

          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-hospital-accent mb-6">Recent Messages</h2>
            <div className="space-y-4">
              {contactRows.map((item) => (
                <div key={item.id} className="rounded-2xl bg-gray-50 p-4">
                  <div className="font-black">{item.name} - {item.subject}</div>
                  <div className="text-sm text-gray-500">{item.phone}</div>
                </div>
              ))}
              {!contactRows.length && <p className="text-gray-400">No contact messages yet.</p>}
            </div>
          </section>

          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-hospital-accent mb-6">Latest Blogs</h2>
            <div className="space-y-4">
              {blogRows.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-2xl bg-gray-50 p-4">
                  <img src={item.image} alt="" className="h-16 w-20 rounded-xl object-cover bg-white" />
                  <div>
                    <div className="font-black">{item.title}</div>
                    <div className="text-sm text-gray-500">{item.category}</div>
                  </div>
                </div>
              ))}
              {!blogRows.length && <p className="text-gray-400">No blogs published yet.</p>}
            </div>
          </section>

          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-hospital-accent mb-6">Newsletter Subscribers</h2>
            <div className="space-y-4">
              {subscriberRows.map((item) => (
                <div key={item.id} className="rounded-2xl bg-gray-50 p-4 font-semibold">{item.email}</div>
              ))}
              {!subscriberRows.length && <p className="text-gray-400">No subscribers yet.</p>}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
