'use client';

import { useState } from "react";

export default function NewsletterForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    // Store form reference BEFORE await
    const form = event.currentTarget;

    setStatus("Subscribing...");

    const formData = new FormData(form);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.get("email"),
          source: "blogs",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(data.error || "Unable to subscribe.");
        return;
      }

      // Use stored reference instead of event.currentTarget
      form.reset();

      setStatus("Subscribed successfully.");
    } catch (error) {
      console.error(error);
      setStatus("Something went wrong. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-4"
    >
      <input
        name="email"
        type="email"
        required
        placeholder="Your email address"
        className="flex-1 px-8 py-5 rounded-full bg-white/10 border border-white/10 focus:outline-none focus:border-hospital-primary transition-colors text-white placeholder:text-white/30"
      />

      <button
        type="submit"
        className="pill-button bg-hospital-primary text-white justify-center py-5"
      >
        Subscribe Now
      </button>

      {status && (
        <p className="text-sm font-semibold text-white/80 sm:self-center">
          {status}
        </p>
      )}
    </form>
  );
}