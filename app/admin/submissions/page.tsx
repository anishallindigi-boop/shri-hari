import { connectMongo } from "@/lib/mongodb";
import { AppointmentModel, ContactModel, NewsletterModel } from "@/lib/models";
import { serializeDocument } from "@/lib/serializers";

export const dynamic = "force-dynamic";

type AppointmentRow = {
  id: string;
  name: string;
  phone: string;
  date: string;
  department: string;
};

type ContactRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type NewsletterRow = {
  id: string;
  email: string;
  source: string;
};

export default async function SubmissionsPage() {
  await connectMongo();
  const [appointments, contacts, newsletters] = await Promise.all([
    AppointmentModel.find().sort({ createdAt: -1 }),
    ContactModel.find().sort({ createdAt: -1 }),
    NewsletterModel.find().sort({ createdAt: -1 }),
  ]);
  const appointmentRows = appointments.map(serializeDocument) as AppointmentRow[];
  const contactRows = contacts.map(serializeDocument) as ContactRow[];
  const newsletterRows = newsletters.map(serializeDocument) as NewsletterRow[];

  return (
    <main className="min-h-screen pt-36 pb-20 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-8 space-y-12">
        <h1 className="text-5xl font-black text-hospital-accent">Submissions</h1>
        <section className="bg-white rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black mb-6">Appointments</h2>
          <div className="space-y-4">
            {appointmentRows.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-2xl p-5">
                <div className="font-black">{item.name} - {item.phone}</div>
                <div className="text-sm text-gray-500">{item.department} on {item.date}</div>
              </div>
            ))}
            {!appointmentRows.length && <p className="text-gray-400">No appointments yet.</p>}
          </div>
        </section>
        <section className="bg-white rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black mb-6">Contact Messages</h2>
          <div className="space-y-4">
            {contactRows.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-2xl p-5">
                <div className="font-black">{item.name} - {item.subject}</div>
                <div className="text-sm text-gray-500">{item.email} | {item.phone}</div>
                <p className="mt-3 text-gray-600">{item.message}</p>
              </div>
            ))}
            {!contactRows.length && <p className="text-gray-400">No messages yet.</p>}
          </div>
        </section>
        <section className="bg-white rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black mb-6">Newsletter Subscribers</h2>
          <div className="space-y-4">
            {newsletterRows.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-2xl p-5">
                <div className="font-black">{item.email}</div>
                <div className="text-sm text-gray-500">Source: {item.source}</div>
              </div>
            ))}
            {!newsletterRows.length && <p className="text-gray-400">No subscribers yet.</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
