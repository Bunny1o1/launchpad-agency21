"use client";

import { useEffect, useState } from "react";

// Kept in parts so the address never appears in the server HTML.
// Cloudflare Email Obfuscation rewrites any address it finds there into a
// /cdn-cgi/l/email-protection link, which crawlers see as a 404.
const USER = "yuvinod";
const DOMAIN = "gmail.com";

/**
 * Email link that is only built in the browser.
 * `label` is the visible text; without it the address itself is shown once mounted.
 */
export function EmailLink({
  label,
  className,
  placeholder = "email",
}: {
  label?: string;
  className?: string;
  placeholder?: string;
}) {
  const [address, setAddress] = useState<string | null>(null);
  useEffect(() => setAddress(`${USER}@${DOMAIN}`), []);

  if (!address) return <span className={className}>{label ?? placeholder}</span>;
  return (
    <a href={`mailto:${address}`} className={className}>
      {label ?? address}
    </a>
  );
}
