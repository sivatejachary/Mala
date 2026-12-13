/**
 * Inserts responsive width and quality transforms onto Cloudinary delivery URLs
 * without altering non-Cloudinary, local, data, or video asset URLs.
 */
export function optimizeCloudinaryImageUrl(
  url: string,
  width: number,
  quality: "auto:good" | "auto:eco" | "auto" = "auto:good",
): string {
  if (!url || width <= 0) return url;
  const trimmed = url.trim();
  const marker = "/image/upload/";
  const idx = trimmed.indexOf(marker);
  if (idx === -1 || !trimmed.startsWith("https://res.cloudinary.com/")) {
    return url;
  }

  const prefix = trimmed.slice(0, idx + marker.length);
  let rest = trimmed.slice(idx + marker.length);
  const slashIdx = rest.indexOf("/");
  if (slashIdx !== -1) {
    const firstSegment = rest.slice(0, slashIdx);
    if (/^(?:f_|q_|w_|h_|c_|dpr_)/.test(firstSegment)) {
      rest = rest.slice(slashIdx + 1);
    }
  }

  return `${prefix}f_auto,q_${quality},w_${Math.round(width)},c_limit/${rest}`;
}
