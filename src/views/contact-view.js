import { couvertureImage, logoImage } from '../models/media-model'

export function contactPageMarkup(content) {
  const cleanPhone = content.site.phone.replace(/\s+/g, '')
  const phoneHref = `tel:${cleanPhone}`
  const mapQuery = encodeURIComponent("28 Rue de l'Église, 95170 Deuil-la-Barre")
  const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`

  return `
    <section class="contact-page-hero reveal is-visible">
      <div class="contact-page-copy">
        <p class="coverage-kicker hero-entrance hero-entrance-1">Contact</p>
        <h1 class="hero-entrance hero-entrance-2">Parlons de votre projet de rénovation.</h1>
        <p class="coverage-hero-text hero-entrance hero-entrance-3">
          Une question, un besoin urgent ou une première idée de chantier ?
          Contactez Artisan Michel Rénovation pour obtenir un retour clair et rapide.
        </p>
        <div class="hero-actions hero-entrance hero-entrance-4">
          <a class="button button-primary" href="${phoneHref}">Appeler maintenant</a>
          <a class="button button-secondary" href="#contact-form">Écrire un message</a>
        </div>
      </div>

      <div class="contact-hero-card hero-entrance hero-entrance-5">
        <img class="contact-hero-logo" src="${logoImage}" alt="${content.site.name}" />
        <img class="contact-hero-image" src="${couvertureImage}" alt="Travaux de rénovation en Île-de-France" />
        <div class="contact-hero-floating">
          <span>Réponse rapide</span>
          <strong>Île-de-France</strong>
          <p>Deuil-la-Barre et alentours.</p>
        </div>
      </div>
    </section>

    <section class="section contact-info-section reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Informations utiles</p>
        <h2>Un contact simple, direct et professionnel.</h2>
      </div>

      <div class="contact-info-grid">
        <article class="contact-info-card reveal reveal-left">
          <span>Téléphone</span>
          <strong>${content.site.phone}</strong>
          <a href="${phoneHref}">Appeler maintenant</a>
        </article>
        <article class="contact-info-card reveal reveal-up" style="--delay:.08s">
          <span>Email</span>
          <strong>${content.site.email}</strong>
          <a href="mailto:${content.site.email}">Envoyer un email</a>
        </article>
        <article class="contact-info-card reveal reveal-right" style="--delay:.16s">
          <span>Adresse</span>
          <strong>28 Rue de l'Église</strong>
          <a href="${mapLink}" target="_blank" rel="noreferrer">Ouvrir la carte</a>
        </article>
      </div>
    </section>

    <section class="section contact-page-main reveal reveal-up">
      <a class="contact-map-card reveal reveal-left" href="${mapLink}" target="_blank" rel="noreferrer">
        <div class="contact-map-frame">
          <iframe
            title="Carte vers Artisan Michel Rénovation"
            src="${mapEmbed}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div class="contact-map-copy">
          <span class="contact-map-kicker">Zone d'intervention</span>
          <h3>Basés à Deuil-la-Barre, intervention en Île-de-France.</h3>
          <p>
            Une adresse claire pour situer l'entreprise, avec des déplacements selon les besoins
            pour les travaux de couverture, peinture et maçonnerie.
          </p>
          <span class="contact-map-link">Ouvrir dans Google Maps</span>
        </div>
      </a>

      <form id="contact-form" class="contact-quote-form contact-page-form reveal reveal-right" data-contact-form>
        <p class="eyebrow">Message direct</p>
        <h2>Écrire à l'entreprise</h2>
        <p class="contact-form-intro">
          Ce formulaire sert aux questions générales. Pour une demande chiffrée, utilisez plutôt le bouton
          “Demander un devis”.
        </p>
        <div class="contact-form-grid">
          <label>
            <span>Nom</span>
            <input type="text" name="name" placeholder="Votre nom" required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="nom@email.fr" required />
          </label>
          <label>
            <span>Téléphone</span>
            <input type="tel" name="phone" placeholder="06 00 00 00 00" />
          </label>
          <label>
            <span>Sujet</span>
            <input type="text" name="subject" placeholder="Objet du message" required />
          </label>
          <label class="full">
            <span>Message</span>
            <textarea name="message" rows="6" placeholder="Écrivez votre message ici." required></textarea>
          </label>
        </div>
        <div class="contact-form-actions">
          <button class="button button-primary" type="submit">Envoyer le message</button>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </form>
    </section>
  `
}
