import { statSync } from "node:fs";
import path from "node:path";
import { portfolio, webUrl } from "./portfolio";

const configuredUrl = webUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "");
export const siteUrl = new URL(new URL(configuredUrl || "https://gtm-portfolio-sigma.vercel.app").origin);
export const siteTitle = `${portfolio.name} | ${portfolio.title}`;

export function absoluteUrl(pathname: string) {
  return new URL(pathname, siteUrl).href;
}

export function publicAsset(src: string) {
  if (!/^\/(?:[\w.-]+\/)*[\w.-]+$/.test(src) || src.split("/").some((part) => part === "." || part === "..")) return undefined;
  try {
    return statSync(path.join(process.cwd(), "public", src.slice(1))).isFile() ? src : undefined;
  } catch {
    return undefined;
  }
}
