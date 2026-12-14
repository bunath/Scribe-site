import type { ReactNode } from "react";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = getLocale(lang);
  const t = getDictionary(locale);

  return (
    <>
      <SiteHeader t={t.nav} locale={locale} />
      <div className="flex-1">{children}</div>
      <SiteFooter t={t.footer} locale={locale} />
    </>
  );
}
