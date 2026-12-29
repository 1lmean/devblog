export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "https://1lmeandev.vercel.app";
  return raw.replace(/\/$/, "");
}
