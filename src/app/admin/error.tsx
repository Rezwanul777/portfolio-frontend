"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminError({ reset }: { reset: () => void }) {
  return <main id="main-content" className="shell admin-page">
    <h1>Admin is unavailable</h1>
    <p>Check that the Express backend is running and its API URL is configured.</p>
    <div className="detail-actions"><Button onClick={reset}>Try again</Button><Button asChild variant="outline"><Link href="/">Back to portfolio</Link></Button></div>
  </main>;
}
