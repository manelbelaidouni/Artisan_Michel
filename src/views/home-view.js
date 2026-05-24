import { galleryPhotos, heroVideo, logoImage, partnerLogos } from '../models/media-model'
import { chooseUsItems, serviceShowcase } from '../models/content-model'
import { callBandMarkup } from './layout-view'
import { icon, safeList, safeText } from './view-helpers'

export function introCards(points) {
  const iconKeys = ['shield', 'availability', 'estimate']
  const fallbackPoints = [
    { title: 'Décennale', text: 'garantie 10 ans' },
    { title: 'Disponible', text: '24h/24, 7j/7' },
    { title: 'Devis gratuit', text: 'diagnostic offert' },
  ]
  const cards = safeList(points).length ? safeList(points) : fallbackPoints

  return `
    <div class="trust-cards">
      ${cards
        .map(
          (item, index) => `
            <article class="trust-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.08}s">
              <span class="trust-icon">${icon(iconKeys[index] || 'services')}</span>
              <div class="trust-copy">
                <h3>${safeText(item.title, fallbackPoints[index]?.title || 'Point fort')}</h3>
                <p>${safeText(item.text, fallbackPoints[index]?.text || '')}</p>
              </div>
            </article>
          `,
        )
        .join('')}
    </div>
  `
}

export function galleryMarquee(photos = galleryPhotos) {
  const galleryItems = safeList(photos).length ? safeList(photos) : galleryPhotos
  const items = galleryItems
    .map(
      (photo) => `
        <figure class="marquee-card">
          <img src="${safeText(photo.src)}" alt="${safeText(photo.alt, 'Photo chantier')}" loading="lazy" />
        </figure>
      `,
    )
    .join('')

  return `
    <div class="marquee-shell">
      <button class="marquee-arrow marquee-arrow-left" type="button" aria-label="Voir les photos précédentes">&lsaquo;</button>
      <div class="marquee-viewport">
        <div class="marquee-track">
          ${items}
          ${items}
        </div>
      </div>
      <button class="marquee-arrow marquee-arrow-right" type="button" aria-label="Voir les photos suivantes">&rsaquo;</button>
    </div>
  `
}

export function statCards(content) {
  const iconKeys = ['years', 'speed', 'services']
  const fallbackStats = [
    { value: '10+', label: 'années de terrain' },
    { value: '48h', label: 'pour un premier retour' },
    { value: 'Île-de-France', label: 'zone d’intervention' },
  ]
  const stats = safeList(content.stats).length ? safeList(content.stats) : fallbackStats

  return `
    <div class="hero-stats">
      ${stats
        .map(
          (item, index) => `
            <article class="stat-card" style="--delay:${index * 0.1}s">
              <span class="stat-icon">${icon(iconKeys[index] || 'services')}</span>
              <strong>${safeText(item.value, fallbackStats[index]?.value || '')}</strong>
              <p>${safeText(item.label, fallbackStats[index]?.label || '')}</p>
            </article>
          `,
        )
        .join('')}
    </div>
  `
}

export function serviceRailMarkup(services) {
  const serviceItems = safeList(services).length ? safeList(services) : serviceShowcase
  const cards = serviceItems
    .map((item, index) => {
      const fallback = serviceShowcase[index % serviceShowcase.length]
      const title = safeText(item.title || item.key, fallback.key)
      const description = safeText(item.description, '')
      const media = safeText(item.image, '') || fallback.media
      const href = safeText(item.href, '') || fallback.href
      const alt = safeText(item.alt, title)

      return `
        <article class="service-spotlight-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.08}s">
          <div class="service-spotlight-media">
            <img src="${media}" alt="${alt}" loading="lazy" />
          </div>
          <div class="service-spotlight-copy">
            <span class="service-spotlight-index">0${index + 1}</span>
            <h3>${title}</h3>
            <p>${description}</p>
          </div>
          <a class="service-spotlight-link" href="${href}" aria-label="Voir la page ${title}">
            ${icon('arrow')}
          </a>
        </article>
      `
    })
    .join('')

  return `
    <div class="service-spotlight-marquee">
      <button class="service-spotlight-arrow service-spotlight-arrow-left" type="button" aria-label="Voir les services précédents">&lsaquo;</button>
      <div class="service-spotlight-shell">
        <div class="service-spotlight-track">
          ${cards}
        </div>
      </div>
      <button class="service-spotlight-arrow service-spotlight-arrow-right" type="button" aria-label="Voir les services suivants">&rsaquo;</button>
    </div>
  `
}

export function chooseUsMarkup() {
  return `
    <section class="section section-choose reveal reveal-up">
      <img class="choose-logo-bg" src="${logoImage}" alt="" aria-hidden="true" />
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Pourquoi nous choisir ?</p>
        <h2>Une approche terrain, rassurante et sérieuse du premier appel jusqu’aux finitions.</h2>
      </div>
      <div class="choose-grid">
        ${chooseUsItems
          .map(
            (item, index) => `
              <article class="choose-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.08}s">
                <span class="choose-icon">
                  <img src="${item.image}" alt="" aria-hidden="true" />
                </span>
                <h3>${safeText(item.title)}</h3>
                <p>${safeText(item.text)}</p>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>
  `
}

export function partnersMarkup() {
  if (!partnerLogos.length) return ''

  const items = partnerLogos
    .map(
      (logo, index) => `
        <article class="partner-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.05}s">
          <img src="${logo.src}" alt="${logo.alt}" loading="lazy" />
        </article>
      `,
    )
    .join('')

  return `
    <section class="section section-partners reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Nos partenaires</p>
        <h2>Des marques reconnues pour accompagner des chantiers fiables et durables.</h2>
      </div>
      <div class="partner-grid">
        ${items}
      </div>
    </section>
  `
}

function reviewStarsMarkup(rating) {
  const safeRating = Math.max(1, Math.min(5, Number(rating) || 5))

  return `
    <div class="review-stars" aria-label="${safeRating} étoiles sur 5">
      ${Array.from({ length: 5 }, (_, index) => `
        <span class="review-star ${index < safeRating ? 'is-active' : ''}">${icon('star')}</span>
      `).join('')}
    </div>
  `
}

export function reviewsMarkup(content) {
  const fallbackReviews = [
    {
      author: 'Client Google',
      text: 'Intervention sérieuse, chantier propre et très bon échange du début à la fin.',
      rating: 5,
      status: 'published',
    },
    {
      author: 'Avis client',
      text: 'Travail soigné et équipe réactive. Nous recommandons pour des travaux de rénovation.',
      rating: 5,
      status: 'published',
    },
    {
      author: 'Particulier',
      text: 'Premier retour rapide, devis clair et résultat final très propre.',
      rating: 5,
      status: 'published',
    },
  ]

  const reviews = (safeList(content.reviews).length ? safeList(content.reviews) : fallbackReviews)
    .filter((review) => safeText(review.status, 'published') === 'published')

  if (!reviews.length) return ''

  return `
    <section class="section section-reviews reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Avis clients</p>
        <h2>Des retours qui renforcent la confiance avant le premier appel.</h2>
      </div>
      <div class="reviews-grid">
        ${reviews
          .map(
            (review, index) => `
              <article class="review-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.06}s">
                ${reviewStarsMarkup(review.rating)}
                <p class="review-text">“${safeText(review.text)}”</p>
                <div class="review-meta">
                  <strong>${safeText(review.author, 'Client')}</strong>
                  <span>Avis Google</span>
                </div>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>
  `
}

export function contactSectionMarkup(content) {
  const serviceOptions = safeList(content.services)
    .map((service) => safeText(service.title))
    .filter(Boolean)
    .map((title) => `<option value="${title}">${title}</option>`)
    .join('')

  const mapLink = "https://www.google.com/maps/search/?api=1&query=28+Rue+de+l'Eglise%2C+95170+Deuil-la-Barre%2C+France"
  const mapEmbed =
    'https://www.openstreetmap.org/export/embed.html?bbox=1.65%2C48.85%2C2.65%2C49.25&layer=mapnik&marker=49.036%2C2.076'

  return `
    <section class="section section-contact reveal reveal-up" id="contact">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Demande de devis</p>
        <h2>Parlons de votre chantier.</h2>
      </div>
      <div class="contact-layout">
        <a class="contact-map-card reveal reveal-left" href="${mapLink}" target="_blank" rel="noreferrer">
          <div class="contact-map-frame">
            <iframe
              src="${mapEmbed}"
              title="Zone d'intervention Artisan Michel Rénovation"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div class="contact-map-copy">
            <span class="contact-map-kicker">Zone d’intervention</span>
            <h3>Deuil-la-Barre, base locale</h3>
            <p>28 Rue de l'eglise, Deuil-la-Barre — intervention dans toute l’Île-de-France</p>
            <span class="contact-map-link">Ouvrir la carte</span>
          </div>
        </a>

        <form class="contact-quote-form reveal reveal-right" data-quote-form>
          <div class="contact-form-grid">
            <label>
              <span>Nom</span>
              <input type="text" name="lastName" placeholder="Votre nom" required />
            </label>
            <label>
              <span>Prénom</span>
              <input type="text" name="firstName" placeholder="Votre prénom" required />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" placeholder="nom@email.fr" required />
            </label>
            <label>
              <span>Téléphone</span>
              <input type="tel" name="phone" placeholder="06 00 00 00 00" required />
            </label>
            <label>
              <span>Type de prestation</span>
              <select name="service" required>
                <option value="">Choisir un service</option>
                ${serviceOptions}
              </select>
            </label>
            <label class="full">
              <span>Adresse du chantier</span>
              <input type="text" name="address" placeholder="Adresse des travaux à réaliser" required />
            </label>
            <label class="full">
              <span>Message optionnel</span>
              <textarea name="message" rows="5" placeholder="Décrivez la situation, le besoin ou les éléments utiles."></textarea>
            </label>
          </div>
          <div class="contact-form-actions">
            <button class="button button-primary" type="submit">Envoyer la demande</button>
            <a class="button button-secondary" href="tel:${content.site.phone.replace(/\s+/g, '')}">Appeler maintenant</a>
          </div>
        </form>
      </div>
    </section>
  `
}

export function homeMarkup(content) {
  const { site, hero, intro, trustPoints, services, gallery } = content
  const emailHref = `mailto:${site.email}`
  const phoneHref = `tel:${site.phone.replace(/\s+/g, '')}`

  return `
    <section class="hero-home">
      <video class="hero-video" autoplay muted loop playsinline>
        <source src="${heroVideo}" type="video/mp4" />
      </video>
      <div class="hero-overlay"></div>
      <div class="hero-inner reveal is-visible">
        <p class="eyebrow hero-entrance hero-entrance-1">${safeText(hero.eyebrow, 'Entreprise artisanale')}</p>
        <h1 class="hero-entrance hero-entrance-2">${safeText(hero.title, 'Des chantiers qui rassurent au premier regard.')}</h1>
        <p class="hero-subheadline hero-entrance hero-entrance-3">${safeText(hero.subheadline)}</p>
        <p class="hero-description hero-entrance hero-entrance-4">${safeText(hero.description)}</p>

        <div class="hero-actions hero-entrance hero-entrance-5">
          <a class="button button-primary" href="#quote-popup" data-open-quote>${site.ctaPrimary}</a>
          <a class="button button-secondary button-phone" href="${phoneHref}">
            <span class="button-icon">${icon('phone')}</span>
            ${site.phone}
          </a>
        </div>

        ${statCards(content)}

        <div class="hero-highlight hero-entrance hero-entrance-9">
          <span class="pulse-dot"></span>
          ${safeText(hero.highlight)}
        </div>
      </div>
    </section>

    <section class="intro-section">
      <div class="intro-metal intro-metal-a"></div>
      <div class="intro-metal intro-metal-b"></div>
      <div class="intro-metal intro-metal-c"></div>
      <div class="intro-bg-shape intro-bg-a"></div>
      <div class="intro-bg-shape intro-bg-b"></div>
      <div class="intro-bg-shape intro-bg-c"></div>
      <div class="intro-bg-shape intro-bg-d"></div>
      <div class="intro-bg-shape intro-bg-e"></div>
      <div class="intro-content">
        <div class="section-heading reveal reveal-up">
          <p class="eyebrow">${safeText(intro.eyebrow)}</p>
          <h2>${safeText(intro.title, 'Artisan — Île-de-France')}</h2>
          <p class="intro-lead">${safeText(intro.descriptionStart)}</p>
          <p class="intro-copy"><span class="accent-copy">${safeText(intro.descriptionMiddle)}</span>${safeText(intro.descriptionEnd)}</p>
          <p class="intro-copy">${safeText(intro.descriptionBottom)}</p>
        </div>

        ${introCards(trustPoints)}

        <div class="reveal reveal-up">
          ${galleryMarquee(gallery)}
        </div>
      </div>
    </section>

    <section class="section section-services reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Des solutions précises pour chaque besoin</p>
        <h2>Nos services</h2>
      </div>
      ${serviceRailMarkup(services)}
    </section>

    ${callBandMarkup(content)}

    ${chooseUsMarkup()}

    ${partnersMarkup()}

    ${reviewsMarkup(content)}

    ${contactSectionMarkup(content)}


  `
}
