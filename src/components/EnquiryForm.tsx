"use client";

import { FormEvent, useState } from "react";

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="enquiry" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          disabled={submitted}
        />
      </div>
      <div>
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="+91"
          disabled={submitted}
        />
      </div>
      <div>
        <label htmlFor="service">Service needed</label>
        <select id="service" name="service" disabled={submitted} defaultValue="Audit & Assurance">
          <option>Audit & Assurance</option>
          <option>Income Tax</option>
          <option>GST</option>
          <option>Financial Advisory</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="msg">Message</label>
        <textarea
          id="msg"
          name="msg"
          rows={3}
          placeholder="Briefly describe what you need help with"
          disabled={submitted}
        />
      </div>
      <button type="submit" disabled={submitted}>
        {submitted ? "Enquiry noted — we'll call you back" : "Send enquiry"}
      </button>
    </form>
  );
}
