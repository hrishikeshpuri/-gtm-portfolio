import { statSync } from "node:fs";
import path from "node:path";
import { portfolio, webUrl } from "./portfolio";

const configuredUrl = webUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "");
export const siteUrl = configuredUrl ? new URL(new URL(configuredUrl).origin) : undefined;
export const siteTitle = `${portfolio.name} | ${portfolio.title}`;

export function absoluteUrl(pathname: string) {
  return siteUrl ? new URL(pathname, siteUrl).href : undefined;
}

export function publicAsset(src: string) {
  if (!/^\/(?:[\w.-]+\/)*[\w.-]+$/.test(src) || src.split("/").some((part) => part === "." || part === "..")) return undefined;
  try {
    return statSync(path.join(process.cwd(), "public", src.slice(1))).isFile() ? src : undefined;
  } catch {
    return undefined;
  }
}
