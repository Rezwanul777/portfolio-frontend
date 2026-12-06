import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { Input } from "@/components/ui/input";
import { signIn } from "../actions";
import { apiConfigured } from "@/lib/api";

export default async function Login({ searchParams }: { searchParams: Promise<{ expired?: string }> }) {
  const { expired } = await searchParams;

  return <main id="main-content" className="login-page shell">
    <Link href="/" className="back-link">← Back to portfolio</Link>
    <div className="admin-card">
      <h1>Admin sign in</h1>
      {expired && <p role="status">Your session expired. Sign in again.</p>}
      {!apiConfigured() && <p role="status">Connect the backend using PORTFOLIO_API_URL before signing in.</p>}
      <ActionForm action={signIn} submit="Sign in" preserveFields={false}>
        <label>Email <Input name="email" type="email" autoComplete="username" required /></label>
        <label>Password <Input name="password" type="password" autoComplete="current-password" required /></label>
      </ActionForm>
    </div>
  </main>;
}
