import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getDictionary } from '@/lib/i18n/dictionaries'

export interface InstitutionalSection {
  title: string
  description: string
  items: readonly { title: string; description: string }[]
}

interface InstitutionalPageProps {
  locale: string
  eyebrow: string
  title: string
  description: string
  sections: readonly InstitutionalSection[]
  ctaTitle: string
  ctaDescription: string
  ctaLabel: string
}

export async function InstitutionalPage({
  locale,
  eyebrow,
  title,
  description,
  sections,
  ctaTitle,
  ctaDescription,
  ctaLabel,
}: InstitutionalPageProps) {
  const dict = await getDictionary(locale)
  const isArabic = locale === 'ar'

  return (
    <div className="flex min-h-screen flex-col">
      <Header locale={locale} dict={dict} />
      <main id="main-content" className="flex-1 bg-white">
        <section className="relative overflow-hidden border-b border-[#e5e0d6] bg-[#f7f6f3] py-16 sm:py-20 lg:py-24">
          <div className="pointer-events-none absolute inset-0 opacity-40 moroccan-pattern-light" aria-hidden="true" />
          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#8c6a14]">{eyebrow}</p>
            <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-tight tracking-tight text-[#231f20] sm:text-5xl">
              {title}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-[#5c5a55] sm:text-base">
              {description}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          {sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`institutional-section-${index}`}>
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-semibold tracking-widest text-[#a8801c]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 id={`institutional-section-${index}`} className="text-2xl font-bold tracking-tight text-[#231f20] sm:text-3xl">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#5c5a55] sm:text-base">{section.description}</p>
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item) => (
                  <article key={item.title} className="rounded-2xl border border-[#e5e0d6] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    <h3 className="text-base font-semibold text-[#231f20]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#5c5a55]">{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="rounded-3xl bg-[#231f20] px-6 py-10 text-white sm:px-10 sm:py-12">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold sm:text-3xl">{ctaTitle}</h2>
              <p className="mt-3 text-sm leading-7 text-white/75 sm:text-base">{ctaDescription}</p>
              <Link
                href={`/${locale}/contact`}
                className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#e8b828] px-6 py-3 text-sm font-bold text-[#231f20] transition-colors hover:bg-[#f3d36a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {ctaLabel}
              </Link>
            </div>
          </section>

          <p className="text-xs leading-6 text-[#7d7a75]">
            {isArabic
              ? 'تُحدّث هذه الصفحة كلما صادقت الجمعية على معلومات أو وثائق جديدة للنشر. لا تُنشر البيانات الشخصية أو الوثائق الداخلية السرية.'
              : locale === 'fr'
                ? 'Cette page est mise à jour lorsque l’association approuve de nouvelles informations ou publications. Les données personnelles et les documents internes confidentiels ne sont pas publiés.'
                : 'This page is updated as the association approves new information and publications. Personal data and confidential internal documents are not published.'}
          </p>
        </div>
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  )
}
