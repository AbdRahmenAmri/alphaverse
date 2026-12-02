

interface MissingPageProps {
  locale: string
  title: string
  description: string
  backHome: string
  services: string
}

export function MissingPage({ locale, title, description, backHome, services }: MissingPageProps) {
  const home = `/${locale}`

  return (
    <div className="studio missing-page">
      <main className="wrap intro missing-main">
        <div>
          <p className="eyebrow">404</p>
          <h1>{title}</h1>
          <p className="lead">{description}</p>
          <div className="buttons">
            <a className="pill blue" href={home}>{backHome}</a>
            <a className="under" href={`${home}#services`}>{services}</a>
          </div>
        </div>
        <div className="art missing-art" aria-hidden="true" dir="ltr">
          <span>4<i />4</span>
        </div>
      </main>
    </div>
  )
}
