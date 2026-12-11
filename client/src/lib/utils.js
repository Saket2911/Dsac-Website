import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import API_BASE from "../config/api.js";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Remove active content from third-party HTML before rendering it.
export function sanitizeHtml(html) {
  if (!html) return "";
  return String(html)
    .replace(/<\s*(script|style|iframe|object|embed|link|meta)[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|link|meta)\b[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

export function getAvatarUrl(url) {
  if (!url) return null;
  if (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:") ||
    url.startsWith("blob:")
  ) {
    return url;
  }
  if (API_BASE.startsWith("http://") || API_BASE.startsWith("https://")) {
    const origin = API_BASE.replace(/\/api\/?$/, "");
    return `${origin}${url.startsWith("/") ? "" : "/"}${url}`;
  }
  return url;
}
