import type { DownloadPlatform } from "@/lib/downloads";
import { Reveal } from "@/components/ui/reveal";

const PLATFORM_ICONS: Record<DownloadPlatform["icon"], React.ReactNode> = {
  windows: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm0 7.9h7.5v7.2L3 19.5v-7.1Zm9.2-8.2L21 3.9v7.6h-8.8V5.2Zm0 8.2H21v7.7l-8.8-1.3v-6.4Z" /></svg>
  ),
  apple: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.05 12.54c-.03-2.9 2.37-4.29 2.48-4.36-1.35-1.98-3.46-2.25-4.21-2.28-1.79-.18-3.5 1.06-4.4 1.06-.91 0-2.31-1.03-3.8-1-1.95.03-3.75 1.14-4.76 2.88-2.03 3.53-.52 8.75 1.46 11.62.97 1.4 2.12 2.97 3.63 2.91 1.46-.06 2.01-.94 3.77-.94s2.26.94 3.8.91c1.57-.03 2.57-1.42 3.53-2.83 1.11-1.62 1.57-3.19 1.6-3.27-.04-.02-3.07-1.18-3.1-4.7ZM14.2 4.06c.8-.97 1.34-2.32 1.19-3.66-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.63Z" /></svg>
  ),
  linux: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 2 2 7l10 5 10-5-10-5Z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>
  ),
};

export function DownloadCards({ platforms }: { platforms: DownloadPlatform[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {platforms.map((platform, index) => (
        <Reveal key={platform.id} delay={index * 0.1} className="h-full">
        <article key={platform.id} className="download-card flex h-full flex-col p-6">
          <div className="flex items-center gap-3">
            <span className="feature-icon">{PLATFORM_ICONS[platform.icon]}</span>
            <h2 className="text-xl font-extrabold text-scribe-ink">{platform.name}</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-scribe-muted">{platform.description}</p>
          <div className="mt-5 flex flex-1 flex-col gap-3">
            {platform.files.map((file) => (
              <div key={file.fileName}>
                <a
                  href={file.href}
                  className="button-primary w-full !justify-between !px-4 text-left"
                >
                  <span className="min-w-0">
                    <span className="block truncate">{file.label}</span>
                    <span className="block text-xs font-medium break-all text-white/75">{file.fileName} · {file.size}</span>
                  </span>
                  <svg className="shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
                </a>
                {file.note && (
                  <p className="mt-2 text-xs leading-relaxed text-scribe-muted">{file.note}</p>
                )}
              </div>
            ))}
          </div>
        </article>
        </Reveal>
      ))}
    </div>
  );
}
