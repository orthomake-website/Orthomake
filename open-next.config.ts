// Configuration for the OpenNext Cloudflare adapter, which turns the
// Next.js build into a Cloudflare Worker.
// Docs: https://opennext.js.org/cloudflare
//
// Every page on this site is pre-built as static HTML, so no incremental
// cache (R2/KV) is needed. If you later add pages that revalidate on a
// timer, add an incremental cache here as the docs describe.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({});
