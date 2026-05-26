// =============================================================================
// /src/app/page.tsx
// Root route — redirects immediately to /dashboard.
// Uses Next.js 14 App Router redirect() (server-side, no flash).
// =============================================================================

import { redirect } from "next/navigation";

export default function RootPage(): never {
  redirect("/dashboard");
}
