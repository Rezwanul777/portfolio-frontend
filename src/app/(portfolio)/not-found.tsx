import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <main id="main-content" className="shell admin-page">
    <h1>Page not found</h1>
    <p>The page may have moved or the project may be unpublished.</p>
    <Button asChild><Link href="/">Back to portfolio</Link></Button>
  </main>;
}
