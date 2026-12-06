import { useState } from "react"
const treatments = [
  {
    id: 'massages',
    title: 'Massages',
    description:
      'Accordez à votre corps un moment de relaxation grâce à nos différents soins et massages.',
  },
  {
    id: 'corps',
    title: 'Soins du Corps',
    description:
      'Des soins pensés pour prendre soin de votre peau et vous offrir un véritable moment de bien-être.',
  },
  {
    id: 'visage',
    title: 'Soins du Visage',
    description:
      'Prenez soin de votre visage grâce à nos prestations dédiées à la beauté et au bien-être.',
  },
  {
    id: 'capillaires',
    title: 'Soins Capillaires',
    description: 'Un moment de soin et d’attention dédié à vos cheveux.',
  },
]

export default function App() {
  const [openTreatment, setOpenTreatment] = useState<string | null>(null)
  return (
    <main>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          <source src="/videos/hero-spa.mp4" type="video/mp4" />
        </video>

        <a className="hero__brand" href="#top">
          L’Algéroise
        </a>

        <div className="hero__overlay" aria-hidden="true" />

        <div className="hero__content">
          <p className="hero__eyebrow">SPA &amp; BIEN-ÊTRE À ALGER</p>

          <h1 id="hero-title">L’Algéroise SPA</h1>

          <p className="hero__description">
            Une parenthèse de détente pensée pour ralentir, respirer et prendre
            soin de vous.
          </p>

          <div className="hero__actions">
            <a className="button button--primary" href="#contact">
              Réserver
            </a>

            <a className="button button--secondary" href="#contact">
              Nous contacter
            </a>
          </div>
        </div>
      </section>

      <section className="concept" aria-labelledby="concept-title">
        <div className="concept__content">
          <h2 className="concept__title" id="concept-title">
            Accordez-vous une parenthèse<br />
            de bien-être, de détente<br />
            et de sérénité.
          </h2>
          <p className="concept__description">
            Hammam, sauna, jacuzzi, piscine et soins personnalisés : L’Algéroise
            vous invite à prendre le temps de vous retrouver.
          </p>
        </div>
      </section>

      <section className="welcome" aria-labelledby="welcome-title">
        <div className="welcome__content">
          <h2 className="welcome__title" id="welcome-title">
            Entrez dans l’univers de L’Algéroise...
          </h2>
          <p className="welcome__intro">
            L’Algéroise est un espace dédié au bien-être et à la relaxation, où
            tradition et modernité se rencontrent.
          </p>
          <p className="welcome__description">
            Profitez d’un moment hors du quotidien grâce à notre hammam
            traditionnel, notre sauna, notre piscine et notre jacuzzi, complétés
            par une sélection de massages et de soins dédiés au corps, au visage
            et aux cheveux.
          </p>
        </div>
      </section>

      <section className="treatments" id="soins" aria-labelledby="treatments-title">
  <div className="treatments__container">
    <div className="treatments__heading">
      <p className="treatments__eyebrow">LA CARTE</p>
      <h2 id="treatments-title">Nos Soins</h2>
    </div>

          <div className="treatments__list">
            {treatments.map((treatment) => {
              const isOpen = openTreatment === treatment.id

              return (
                <article className="treatment" key={treatment.id}>
                  <button
                    className="treatment__trigger"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenTreatment(isOpen ? null : treatment.id)
                    }
                  >
                    <h3>{treatment.title}</h3>
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>

                  {isOpen && (
                    <div className="treatment__content">
                      <p>{treatment.description}</p>
                      <a className="button button--primary" href="#contact">
                        Réserver
                      </a>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
  </div>
</section>
    </main>
  )
}
