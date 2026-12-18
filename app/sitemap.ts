import { projects, site } from "../lib/content";
export default function sitemap() {
  return ["/", ...projects.map((p) => "/work/" + p.slug)].map((path) => ({
    url: site.url + path,
  }));
}
