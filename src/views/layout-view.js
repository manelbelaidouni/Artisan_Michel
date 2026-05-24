import { logoImage } from '../models/media-model'
import { icon, safeList, safeText } from './view-helpers'

export function navMarkup(activePage) {
  const isActive = (page) => (activePage === page ? 'is-active' : '')
  const isGroupActive = (pages) => (pages.includes(activePage) ? 'is-active' : '')

  return `
    <nav class="site-nav">
      <div class="nav-group ${isGroupActive(['home', 'about', 'faq'])}">
        <a class="nav-link ${isActive('home')}" href="/index.html">Accueil</a>
        <div class="nav-dropdown">
          <a href="/a-propos.html">À propos</a>
          <a href="/faq.html">FAQ</a>
        </div>
      </div>

      <a class="nav-link ${isActive('maconnerie')}" href="/maconnerie.html">Maçonnerie</a>
      <a class="nav-link ${isActive('couverture')}" href="/couverture.html">Couverture</a>

      <a class="nav-link ${isActive('peinture')}" href="/peinture.html">Peinture</a>

      <a class="nav-link ${isActive('blog')}" href="/blog.html">Blog</a>
      <a class="nav-link ${isActive('contact')}" href="/contact.html">Contact</a>
    </nav>
  `
}

export function headerMarkup(content, activePage) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`

  return `
    <header class="site-header">
      <div class="header-glass">
        <a class="brand" href="/index.html">
          <img class="brand-logo" src="${logoImage}" alt="${content.site.name}" />
          <span class="brand-copy">
            <strong>${content.site.name}</strong>
            <small>${content.site.tagline}</small>
          </span>
        </a>

        ${navMarkup(activePage)}

        <div class="header-utility">
          <a class="header-phone" href="${phoneHref}" aria-label="Appeler le ${content.site.phone}">
            <span class="header-phone-label">Tél. :</span>
            <span class="header-phone-number">${content.site.phone}</span>
          </a>
          <a class="header-quote" href="#quote-popup" data-open-quote>Devis gratuit</a>
        </div>

        <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Ouvrir le menu">
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  `
}

export function footerMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`

  return `
    <footer class="site-footer reveal reveal-up">
      <div class="footer-grid">
        <div class="footer-brand">
          <img class="footer-logo" src="${logoImage}" alt="${content.site.name}" />
          <div class="footer-brand-copy">
            <strong>${content.site.name}</strong>
            <p>${content.site.tagline}</p>
            <span>Intervention à Deuil-la-Barre et dans toute l’Île-de-France.</span>
          </div>
        </div>
        <div class="footer-column">
          <span class="footer-title">Navigation</span>
          <a href="/index.html">Accueil</a>
          <a href="/couverture.html">Couverture</a>
          <a href="/maconnerie.html">Maçonnerie</a>
          <a href="/peinture.html">Peinture</a>
          <a href="/blog.html">Blog</a>
          <a href="/contact.html">Contact</a>
        </div>
        <div class="footer-column">
          <span class="footer-title">Contact</span>
          <a href="${phoneHref}">${content.site.phone}</a>
          <a href="mailto:${content.site.email}">${content.site.email}</a>
          <p>28 Rue de l'eglise, Deuil-la-Barre</p>
          <p>Intervention dans toute l’Île-de-France</p>
        </div>
        <div class="footer-column footer-actions">
          <span class="footer-title">Besoin rapide</span>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
          <a class="button button-primary" href="#quote-popup" data-open-quote>Demander un devis</a>
          <a class="footer-link-muted" href="/mentions-legales.html">Mentions légales</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 ${content.site.name}. Tous droits réservés.</p>
        <a href="/mentions-legales.html">Mentions légales</a>
      </div>
      <div>
        <a href="mailto:${content.site.email}">${content.site.email}</a>
      </div>
    </footer>
  `
}

export function floatingCallMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`

  return `
    <a class="floating-call" href="${phoneHref}" aria-label="Appeler ${content.site.phone}">
      <span class="floating-call-label">Demande d'intervention</span>
      <span class="floating-call-icon">${icon('phone')}</span>
    </a>
  `
}

export function callBandMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`

  return `
    <section class="call-band reveal reveal-up">
      <div class="call-band-shell">
        <div class="call-band-copy">
          <span class="call-band-text">Besoin d'un premier retour rapide sur votre chantier ? Contact immédiat et devis gratuit.</span>
        </div>
        <div class="call-band-actions">
          <a class="call-band-action" href="${phoneHref}" aria-label="Appeler le ${content.site.phone}">
            <span class="call-band-phone-label">Appeler maintenant</span>
          </a>
          <a class="call-band-quote" href="#quote-popup" data-open-quote>Demander un devis</a>
        </div>
      </div>
    </section>
  `
}

export function quoteModalMarkup(content) {
  const serviceOptions = safeList(content.services)
    .map((service) => safeText(service.title))
    .filter(Boolean)
    .map((title) => `<option value="${title}">${title}</option>`)
    .join('')

  return `
    <div class="quote-modal" data-quote-modal aria-hidden="true">
      <div class="quote-modal-backdrop" data-close-quote></div>
      <div class="quote-modal-panel" role="dialog" aria-modal="true" aria-labelledby="quote-modal-title">
        <button class="quote-modal-close" type="button" aria-label="Fermer" data-close-quote>&times;</button>
        <div class="quote-modal-heading">
          <p class="eyebrow">Demande de devis</p>
          <h2 id="quote-modal-title">Parlons de votre chantier.</h2>
        </div>
        <form class="contact-quote-form quote-modal-form" data-quote-form>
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
    </div>
  `
}
