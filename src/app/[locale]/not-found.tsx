import { getLocale, getTranslations } from 'next-intl/server'
import { MissingPage } from '@/components/landing/MissingPage'

export default async function NotFound() {
  const locale = await getLocale()
  const t = await getTranslations('NotFound')
  const studio = await getTranslations('Studio')
  return <MissingPage locale={locale} title={t('title')} description={t('description')}
    backHome={t('backHome')} services={studio('explore')} />
}
