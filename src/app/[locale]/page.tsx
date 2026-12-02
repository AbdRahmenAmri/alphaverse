import type { CSSProperties } from 'react'
import { Navbar } from '@/components/landing/Navbar'
import { Footer } from '@/components/landing/Footer'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { AppWindow, Layers3, LifeBuoy, Plus } from 'lucide-react'

const icons = [AppWindow, Layers3, LifeBuoy]

export default async function Index({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Studio')
  const footer = await getTranslations('Footer')
  const offers: [string, string][] = t.raw('offers')
  const questions: [string, string][] = t.raw('faq')

  return <div className="studio">
    <Navbar />
    <main>
      <section className="intro wrap">
        <div className="intro-copy"><p className="eyebrow">{t('kicker')}</p>
          <h1>{t('title')} <em>{t('accent')}</em></h1>
          <p className="lead">{t('intro')}</p>
          <div className="buttons"><a className="pill blue" href="#contact">{t('cta')}</a><a className="under" href="#services">{t('explore')}</a></div>
        </div>
        <div className="art" aria-hidden="true"><div className="sculpture">{Array.from({length: 56}, (_,i) => <i key={i} style={{'--i':i} as CSSProperties}/>)}</div></div>
      </section>
      <section id="services" className="services"><div className="wrap"><p className="eyebrow">{t('serviceLabel')}</p><h2>{t('serviceHeading')}</h2>
        <div className="offer-grid">{offers.map(([title,description],i) => {const Icon=icons[i]; return <article key={title}><Icon aria-hidden="true" size={32} strokeWidth={1.5}/><h3>{title}</h3><p>{description}</p></article>})}</div>
      </div></section>
      <section id="questions" className="faq wrap"><h2>{t('faqHeading')}</h2><div>{questions.map(([q,a]) => <details key={q}><summary>{q}<Plus aria-hidden="true" size={20}/></summary><p>{a}</p></details>)}</div></section>
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner">
          <div>
            <p className="eyebrow">{t('contact')}</p>
            <h2 id="contact-title">{t('contactHeading')}</h2>
            <p className="lead">{t('contactText')}</p>
          </div>
          <address className="contact-links">
            <a href="mailto:contact@alphaverse.tn">
              <span>{footer('email')}</span><bdi>contact@alphaverse.tn</bdi>
            </a>
            <a href="tel:+21651543503">
              <span>{footer('phone')}</span><bdi dir="ltr">+216 51 543 503</bdi>
            </a>
          </address>
        </div>
      </section>
    </main>
    <Footer />
  </div>
}
