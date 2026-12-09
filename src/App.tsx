import { useState } from "react"

const WHATSAPP_URL = 'https://wa.me/213556201984'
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

const activities = [
  {
    id: 'hammam',
    eyebrow: 'ACCÈS HAMMAM & BAINS',
    title: 'Hammam\nTraditionnel',
    description:
      'Retrouvez les bienfaits d’un hammam traditionnel dans une atmosphère propice à la détente et au lâcher-prise.',
    image: '/images/hammam.jpg',
    imageAlt: 'Hammam traditionnel de L’Algéroise SPA',
    variant: 'carte--hammam',
  },
  {
    id: 'sauna',
    eyebrow: 'ACCÈS HAMMAM & BAINS',
    title: 'Sauna',
    description:
      'Une parenthèse de chaleur et de relaxation pour vous offrir un véritable moment de déconnexion.',
    image: '/images/sauna.jpg',
    imageAlt: 'Séance de sauna à L’Algéroise SPA',
    variant: 'carte--sauna',
  },
  {
    id: 'piscine',
    eyebrow: 'ACCÈS HAMMAM & BAINS',
    title: 'Piscine &\nJacuzzi',
    description:
      'Profitez d’un moment de détente dans nos espaces aquatiques et laissez le quotidien derrière vous.',
    image: '/images/piscine.jpg',
    imageAlt: 'Piscine et jacuzzi de L’Algéroise SPA',
    variant: 'carte--piscine',
  },
]

const faqs = [
  {
    id: 'tenue',
    question: 'Que faut-il apporter pour sa séance ?',
    answer:
      'Pour votre confort, nous vous recommandons d’apporter un maillot de bain. L’établissement étant mixte, le port du maillot de bain est obligatoire.',
  },
  {
    id: 'linge',
    question: 'Fournissez-vous le linge et les claquettes ?',
    answer:
      'Oui. À votre arrivée, nous vous fournissons un peignoir, une grande serviette et une paire de claquettes antidérapantes. Un casier privatif sécurisé est également à votre disposition.',
  },
  {
    id: 'arrivee',
    question: 'Combien de temps à l’avance faut-il arriver ?',
    answer:
      'Nous vous conseillons d’arriver 15 minutes avant le début de votre soin, afin de vous installer tranquillement et de commencer à vous détendre.',
  },
  {
    id: 'contre-indications',
    question: 'Y a-t-il des contre-indications pour le hammam ?',
    answer:
      'Le hammam est déconseillé aux femmes enceintes et aux personnes souffrant de problèmes cardiaques, de troubles circulatoires graves ou de maladies respiratoires aiguës. En cas de doute, consultez un médecin.',
  },
]

const reviews = [
  {
    name: 'Nadia B.',
    text: 'Un véritable moment de détente. Les espaces sont soignés et l’équipe est très attentionnée.',
  },
  {
    name: 'Sarah M.',
    text: 'Le hammam et le massage étaient parfaits. Je recommande pour s’accorder une vraie pause.',
  },
  {
    name: 'Amine K.',
    text: 'Un lieu calme, propre et agréable. Une belle expérience de bien-être à Alger.',
  },
]


export default function App() {
  const [isGalleryExpanded, setIsGalleryExpanded] = useState(false)
  const [openTreatment, setOpenTreatment] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0].id)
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
            <a className="button button--primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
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
                      <a className="button button--primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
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

      <section className="activity" aria-labelledby="activity-title">
        <div className="activity__heading">
          <p className="activity__eyebrow">L’EXPÉRIENCE</p>
          <h2 id="activity-title">Nos Activités</h2>
        </div>

        <div className="activity__content">
          {activities.map((activity) => (
            <article
              className={`carte ${activity.variant}`}
              key={activity.id}
            >
              <div className="carte__media">
                {activity.image && (
                  <img
                    src={activity.image}
                    alt={activity.imageAlt}
                    loading="lazy"
                  />
                )}
              </div>

              <div className="carte__body">
                <div className="carte__top">
                  <span className="activity__eyebrow">
                    {activity.eyebrow}
                  </span>
                  <button
                    className="activity__button"
                    type="button"
                    aria-label={`En savoir plus sur ${activity.title.replace('\n', ' ')}`}
                  >
                    +
                  </button>
                </div>

                <h3 className="carte__title">{activity.title}</h3>

                <p className="carte__description">{activity.description}</p>

                <div className="carte__actions">
                  <a className="button button--outline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    Réserver
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

            <section className="gallery" aria-labelledby="gallery-title">
        <div className="gallery__container">
          <div className="gallery__header">
            <div>
              <h2 className="gallery__title" id="gallery-title">
                Découvrez notre univers
              </h2>
              <p className="gallery__description">
                Un espace pensé pour vous offrir une véritable pause loin du
                quotidien.
              </p>
            </div>

            {!isGalleryExpanded && (
              <button
                className="button button--outline-dark"
                type="button"
                onClick={() => setIsGalleryExpanded(true)}
              >
                + DE PHOTOS
              </button>
            )}
          </div>

          <div className="gallery__grid">
            <div className="gallery__item gallery__item--tall">
              <img
                src="/images/hammam.jpg"
                alt="Hammam traditionnel de L’Algéroise SPA"
                loading="lazy"
              />
            </div>

            <div className="gallery__stack">
              <div className="gallery__item">
                <img
                  src="/images/sauna.jpg"
                  alt="Sauna de L’Algéroise SPA"
                  loading="lazy"
                />
              </div>
              <div className="gallery__item">
                <img
                  src="/images/piscine.jpg"
                  alt="Piscine et jacuzzi de L’Algéroise SPA"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {isGalleryExpanded && (
            <div className="gallery__more">
              <div className="gallery__item">
                <img
                  src="/images/hammam.jpg"
                  alt="Détente au hammam"
                  loading="lazy"
                />
              </div>
              <div className="gallery__item">
                <img
                  src="/images/sauna.jpg"
                  alt="Espace sauna"
                  loading="lazy"
                />
              </div>
              <div className="gallery__item">
                <img
                  src="/images/piscine.jpg"
                  alt="Bassin détente"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="reviews" aria-labelledby="reviews-title">
        <div className="reviews__container">
          <h2 id="reviews-title">Ils ont adoré, ils témoignent…</h2>

          <div className="reviews__grid">
            {reviews.map((review) => (
              <article className="review" key={review.name}>
                <p className="review__stars" aria-label="5 étoiles sur 5">
                  ★★★★★
                </p>
                <p className="review__text">« {review.text} »</p>
                <p className="review__author">{review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-title">
        <div className="faq__container">
          <h2 id="faq-title">Questions Fréquentes</h2>

          <div className="faq__list">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.id
              const contentId = `faq-${faq.id}`

              return (
                <article className="faq__item" key={faq.id}>
                  <h3>
                    <button
                      className="faq__trigger"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq__icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div className="faq__answer" id={contentId}>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <div className="cta__content">
          <h2 id="cta-title">Votre moment commence ici.</h2>
          <p>
            Besoin de vous évader, de prendre soin de vous ou simplement de vous
            accorder une pause ?
          </p>
          <a className="button button--primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            RÉSERVER
          </a>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact__container">
          <div className="contact__introduction">
            <h2 id="contact-title">Nous contacter</h2>
            <p className="contact__lead">Une question ? Besoin d’aide ?</p>
            <p>
              Notre équipe est à votre écoute pour préparer votre moment de
              bien-être à L’Algéroise.
            </p>
            <a className="contact__phone" href="tel:+213556201984">
              0556 20 19 84
            </a>
          </div>

          <div className="contact__card">
            <h3>Retrouvez L’Algéroise</h3>
            <dl>
              <div>
                <dt>Adresse</dt>
                <dd>Alger Centre, Alger</dd>
              </div>
              <div>
                <dt>Horaires</dt>
                <dd>
                  Femmes : 08:30 – 17:00
                  <br />
                  Hommes &amp; couples : 17:30 – 00:00
                  <br />
                  Dimanche : fermé
                </dd>
              </div>
            </dl>
            <a
              className="button button--outline-dark"
              href="https://www.google.com/maps/search/?api=1&query=Alger%20Centre"
              target="_blank"
              rel="noreferrer"
            >
              ITINÉRAIRE
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer__container">
          <div className="footer__top">
            <div className="footer__lead">
              <h2 className="footer__headline">
                Votre parenthèse
                <br />
                commence ici
              </h2>
              <div className="footer__actions">
                <a
                  className="footer__pill"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>RÉSERVER</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a className="footer__pill" href="#contact">
                  <span>NOUS CONTACTER</span>
                  <span aria-hidden="true">@</span>
                </a>
              </div>
            </div>

            <nav className="footer__nav" aria-label="Navigation pied de page">
              <a href="#soins">Nos Soins</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Alger%20Centre"
                target="_blank"
                rel="noreferrer"
              >
                Itinéraire
              </a>
              <a href="#contact">Contact</a>
            </nav>
          </div>

          <div className="footer__wordmark-wrap" aria-hidden="true">
            <p className="footer__wordmark">L’ALGÉROISE</p>
          </div>

          <div className="footer__bottom">
            <p>©2026 — L’Algéroise SPA</p>
            <p>Alger Centre · Bien-être &amp; Hammam</p>
            <div className="footer__bottom-right">
              <a href="#top" className="footer__top-link">
                Haut de page ↑
              </a>
              <span className="footer__lang">FR</span>
            </div>
          </div>
        </div>
      </footer>

      <a className="contact-bubble" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Nous contacter sur WhatsApp">
        W
      </a>
    </main>
  )
}
