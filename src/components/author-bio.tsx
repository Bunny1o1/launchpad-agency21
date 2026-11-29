import Link from "next/link";

export const LINKEDIN_URL = "https://www.linkedin.com/in/yuvinod/";

/**
 * Compact author box for blog articles and /about.
 * Uses initials until a headshot is added; to switch, drop the photo at
 * public/images/vinod-yadav.webp and replace the initials div with next/image.
 */
export function AuthorBio({ showBookLink = true }: { showBookLink?: boolean }) {
  return (
    <div className="mt-12 p-8 rounded-2xl border border-border bg-card flex flex-col sm:flex-row gap-6 items-start">
      <div
        className="w-14 h-14 rounded-xl bg-gradient-to-br from-surface to-border border border-border flex items-center justify-center text-lg font-bold text-muted-foreground shrink-0"
        aria-hidden="true"
      >
        VY
      </div>
      <div>
        <p className="font-bold mb-1">
          <Link href="/about" className="hover:underline underline-offset-4">
            Vinod Yadav
          </Link>
        </p>
        <p className="text-sm text-accent mb-3">Founder, Saasible</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Vinod has spent 8+ years running enterprise WhatsApp Business, RCS, SMS and
          conversational AI programmes for global brands. He founded Saasible to give
          consumer brands the same AI-led customer lifecycles.
        </p>
        <div className="flex flex-wrap gap-4 mt-4">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-accent hover:underline"
          >
            Vinod on LinkedIn ↗
          </a>
          {showBookLink && (
            <Link href="/book" className="text-xs font-semibold text-accent hover:underline">
              Book a Free Call ↗
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
