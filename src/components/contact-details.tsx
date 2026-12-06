"use client";

import { Copy, Download, FileText, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

const email = "rezwanul.haquebd777@gmail.com";
const phone = "+8801890440626";

export function ContactDetails({ location, resume }: { location: string; resume?: string }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return <>
    <ul className="contact-methods">
      <li>
        <Mail aria-hidden="true" />
        <a href={`mailto:${email}`}>{email}</a>
        <button type="button" className="contact-copy" aria-label="Copy email address" onClick={copyEmail}>
          <Copy aria-hidden="true" />{copyStatus === "copied" ? "Copied" : "Copy"}
        </button>
      </li>
      <li><Phone aria-hidden="true" /><a href={`tel:${phone}`}>{phone}</a></li>
      <li><MessageCircle aria-hidden="true" /><a href={`https://wa.me/${phone.slice(1)}`} target="_blank" rel="noreferrer">Message me on WhatsApp</a></li>
      {location && <li><MapPin aria-hidden="true" /><span>{location}</span></li>}
    </ul>
    {copyStatus !== "idle" && <p className="sr-only" role="status">{copyStatus === "copied" ? "Email address copied." : "Copy unavailable. Select the email address to copy it."}</p>}
    {copyStatus === "error" && <p className="contact-copy-help" aria-hidden="true">Select the email address to copy it manually.</p>}
    {resume && <div className="contact-resume">
      <a href={resume}><FileText aria-hidden="true" /> View résumé</a>
      {resume.startsWith("/") && <a href={resume} download><Download aria-hidden="true" /> Download résumé</a>}
    </div>}
  </>;
}
