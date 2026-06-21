"use client";

import { useState } from "react";
import GlassButton from "@/components/GlassButton";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className="py-20 flex flex-col items-center">
      <div className="relative w-full">
        <p className="section-heading">
          Contact Us
        </p>
        <h2 className="section-subheading">
          Schedule an Appointment
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[1376px] px-2 flex flex-col gap-6 mt-[120px] contact-form font-[family-name:var(--font-clash-display)]"
      >
        <div className="flex gap-4">
          <label>
            Hello, My name is
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name here"
          />
          <label>
            and I am looking for
          </label>
          <select
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              style={{ appearance: "none" }}
              className={ formData.interest.length ? "text-white" : "!text-white/20" }
          >
            <option value="" className="bg-dark">
              Select Service
            </option>
            <option value="ai-ml" className="bg-dark">
              AI & Machine Learning
            </option>
            <option value="data-engineering" className="bg-dark">
              Data Engineering
            </option>
            <option value="bi-analytics" className="bg-dark">
              Business Intelligence
            </option>
            <option value="custom-software" className="bg-dark">
              Custom Software
            </option>
          </select>
        </div>

        <div className="flex gap-4">
          <label>
            Get in touch with me at
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email address here"
          />
          <label>
            or at
          </label>
          <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your phone number here"
          />
        </div>

        <div className="md:col-span-2 pt-16 flex justify-center">
          <GlassButton>Submit Inquiry</GlassButton>
        </div>
      </form>
    </section>
  );
}
