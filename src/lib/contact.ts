import "server-only";
import nodemailer from "nodemailer";
import { z } from "zod";
import { api, ApiError } from "@/lib/api";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z.string().trim().max(254).email("Enter a valid email address."),
  subject: z.string().trim().min(1, "Enter a subject.").max(120).regex(/^[^\r\n]+$/, "Enter a single-line subject.").optional(),
  message: z.string().trim().min(10, "Enter a message of at least 10 characters.").max(2000),
});

const windowMs = 10 * 60 * 1000;
const sendAttempts = new Map<string, { count: number; expires: number }>();

function allowAttempt(key: string, limit: number) {
  const now = Date.now();
  const existing = sendAttempts.get(key);
  if (existing && existing.expires > now) {
    if (existing.count >= limit) return false;
    existing.count += 1;
    return true;
  }

  if (sendAttempts.size >= 1000) {
    for (const [storedKey, value] of sendAttempts) {
      if (value.expires <= now) sendAttempts.delete(storedKey);
    }
    if (sendAttempts.size >= 1000) return false;
  }
  sendAttempts.set(key, { count: 1, expires: now + windowMs });
  return true;
}

type ContactInput = z.infer<typeof contactSchema>;

function smtpTransport() {
  const configuredHost = process.env.SMTP_HOST?.trim();
  const gmail = !configuredHost && process.env.GMAIL_USER?.trim();
  const host = configuredHost || (gmail ? "smtp.gmail.com" : undefined);
  const port = configuredHost ? Number(process.env.SMTP_PORT) : 465;
  const user = configuredHost ? process.env.SMTP_USER?.trim() : gmail;
  const configuredPassword = process.env.SMTP_PASSWORD;
  const pass = configuredHost
    ? (host?.toLowerCase() === "smtp.gmail.com" ? configuredPassword?.replace(/\s/g, "") : configuredPassword)
    : process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || user;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || user;
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !user || !pass || !from || !to) return null;
  const secure = configuredHost && process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  return {
    from, to,
    transport: nodemailer.createTransport({
      host, port, secure, requireTLS: !secure, auth: { user, pass },
      connectionTimeout: 4500, greetingTimeout: 4500, socketTimeout: 6000, dnsTimeout: 4500,
    }),
  };
}

async function notifyInbox(input: ContactInput, messageId: string) {
  const smtp = smtpTransport();
  if (!smtp) return;
  const { name, email, subject, message } = input;
  try {
    await smtp.transport.sendMail({
      from: { name: "Portfolio Contact", address: smtp.from },
      to: smtp.to,
      replyTo: { name: name.replace(/[\r\n]+/g, " "), address: email },
      subject: subject ? `[Portfolio] ${subject}` : "New portfolio contact message",
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "unknown";
    console.error("Portfolio SMTP notification failed", { messageId, code });
  }
}

export async function deliverContact(payload: unknown, requestHeaders: Headers) {
  const input = contactSchema.safeParse(payload);
  if (!input.success) return { status: 400, error: input.error.issues[0].message };
  const { name, email, subject, message } = input.data;
  const inboxMessage = subject ? `Subject: ${subject}\n\n${message}` : message;
  if (inboxMessage.length > 2000) return { status: 400, error: "Your subject and message are too long together." };
  const senderAddress = requestHeaders.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const senderKey = senderAddress ? "ip:" + senderAddress : "local";
  if (!allowAttempt(senderKey, 20) || !allowAttempt("email:" + input.data.email.toLowerCase(), 3)) {
    return { status: 429, error: "Too many attempts. Please try again in a few minutes." };
  }

  let receipt: { id: string };
  try {
    receipt = await api<{ id: string }>("messages", { method: "POST", body: { name, email, message: inboxMessage } });
  } catch (error) {
    return { status: error instanceof ApiError && error.status === 400 ? 400 : 503,
      error: "Your message could not be saved. Please try again or use the email link." };
  }

  await notifyInbox(input.data, receipt.id);
  return { status: 200 };
}
