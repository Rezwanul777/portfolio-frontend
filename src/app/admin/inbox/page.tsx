import { AdminNav } from "@/components/admin-nav";
import { Button } from "@/components/ui/button";
import { adminApi } from "@/lib/api";
import type { Message } from "@/lib/types";
import { updateMessage } from "../actions";

export default async function AdminInbox({ searchParams }: { searchParams: Promise<{ update?: string }> }) {
  const [messages, query] = await Promise.all([adminApi<Message[]>("messages"), searchParams]);

  return <><AdminNav /><main id="main-content" className="shell admin-page">
    <div className="admin-heading"><div><h1>Inbox</h1><p>Messages sent through your portfolio contact form.</p></div></div>
    {query.update === "failed" && <p className="form-error" role="alert">The message could not be updated.</p>}
    <div className="inbox-list">
      {messages.length === 0 && <p>No contact messages yet.</p>}
      {messages.map(message => <article className="admin-card message-card" key={message.id}>
        <div className="admin-heading"><div><h2>{message.name}</h2><p><a href={`mailto:${message.email}`}>{message.email}</a></p></div>
          <p>{message.read ? "Read" : "Unread"} · <time dateTime={message.createdAt}>
            {new Date(message.createdAt).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" })}
          </time></p></div>
        <p className="whitespace-pre-wrap break-words">{message.message}</p>
        {!message.read && <form action={updateMessage.bind(null, message.id)}><Button type="submit" variant="outline">Mark read</Button></form>}
      </article>)}
    </div>
  </main></>;
}
