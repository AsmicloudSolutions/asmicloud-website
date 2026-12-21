import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/content";
import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services/", "/services/secure-software-delivery-devsecops/", "/case-studies/", "/technology/", "/contact/", "/blog/", ...POSTS.map((p) => `/blog/${p.slug}/`), ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}/`)];
  return paths.map((p) => ({ url: SITE.url + p }));
}
