import { redirect } from "next/navigation";
import { site } from "@/data/site";

// The résumé is a static PDF served from /public. Keep the /resume route so
// existing nav/footer/sitemap links resolve, and send visitors straight to it.
export default function ResumePage() {
  redirect(site.links.resume);
}
