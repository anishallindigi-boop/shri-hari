import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const appointmentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    message: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const contactSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const blogSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    author: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    imageId: { type: Schema.Types.ObjectId, ref: "Upload", default: null },
    readTime: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const uploadSchema = new Schema(
  {
    filename: { type: String, required: true, trim: true },
    originalName: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    size: { type: Number, required: true },
    type: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const newsletterSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    source: { type: String, default: "blogs", trim: true },
  },
  { timestamps: true }
);

export type AppointmentDocument = InferSchemaType<typeof appointmentSchema> & { _id: mongoose.Types.ObjectId };
export type ContactDocument = InferSchemaType<typeof contactSchema> & { _id: mongoose.Types.ObjectId };
export type BlogDocument = InferSchemaType<typeof blogSchema> & { _id: mongoose.Types.ObjectId };
export type UploadDocument = InferSchemaType<typeof uploadSchema> & { _id: mongoose.Types.ObjectId };
export type NewsletterDocument = InferSchemaType<typeof newsletterSchema> & { _id: mongoose.Types.ObjectId };

export const AppointmentModel =
  (mongoose.models.Appointment as Model<AppointmentDocument>) ||
  mongoose.model<AppointmentDocument>("Appointment", appointmentSchema);

export const ContactModel =
  (mongoose.models.Contact as Model<ContactDocument>) ||
  mongoose.model<ContactDocument>("Contact", contactSchema);

export const BlogModel =
  (mongoose.models.Blog as Model<BlogDocument>) ||
  mongoose.model<BlogDocument>("Blog", blogSchema);

export const UploadModel =
  (mongoose.models.Upload as Model<UploadDocument>) ||
  mongoose.model<UploadDocument>("Upload", uploadSchema);

export const NewsletterModel =
  (mongoose.models.Newsletter as Model<NewsletterDocument>) ||
  mongoose.model<NewsletterDocument>("Newsletter", newsletterSchema);
