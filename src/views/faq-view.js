import { faqItems } from '../models/content-model'
import { safeList, safeText } from './view-helpers'

export function faqPageMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`
  const questions = safeList(content.faq).length ? safeList(content.faq) : faqItems
  const faqHighlights = [
    { value: '24h', label: 'pour un premier retour' },
    { value: 'Devis', label: 'gratuit selon le chantier' },
    { value: 'Île-de-France', label: 'zone d’intervention principale' },
  ]

  return `
    <section class="faq-page-hero reveal is-visible">
      <div class="faq-page-grid">
        <div class="faq-page-copy">
          <p class="coverage-kicker hero-entrance hero-entrance-1">FAQ</p>
          <h1 class="hero-entrance hero-entrance-2">Des réponses claires avant de lancer votre chantier.</h1>
          <p class="faq-page-text hero-entrance hero-entrance-3">
            Délais, devis, zone d’intervention, photos à envoyer, type de prestations : retrouvez ici les
            réponses les plus utiles pour avancer rapidement et sereinement.
          </p>
          <div class="hero-actions hero-entrance hero-entrance-4">
            <a class="button button-primary" href="#quote-popup" data-open-quote>${content.site.ctaPrimary}</a>
            <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
          </div>
        </div>
        <div class="faq-page-panel hero-entrance hero-entrance-5">
          <div class="faq-glow faq-glow-a"></div>
          <div class="faq-glow faq-glow-b"></div>
          <div class="faq-highlight-grid">
            ${faqHighlights
              .map(
                (item, index) => `
                  <article class="faq-highlight-card" style="--delay:${index * 0.08}s">
                    <strong>${item.value}</strong>
                    <span>${item.label}</span>
                  </article>
                `,
              )
              .join('')}
          </div>
          <div class="faq-mini-note">
            <span class="faq-mini-dot"></span>
            <p>Un premier échange simple pour cadrer votre besoin avant intervention.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq-rich-section reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Questions fréquentes</p>
        <h2>Tout ce qu’il faut savoir avant de demander un devis.</h2>
      </div>

      <div class="faq-rich-grid">
        ${questions
          .map(
            (item, index) => `
              <details class="faq-rich-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.08}s" ${index === 0 ? 'open' : ''}>
                <summary>
                  <span class="faq-rich-index">0${index + 1}</span>
                  <span class="faq-rich-question">${safeText(item.question, 'Question fréquente')}</span>
                  <span class="faq-rich-toggle"></span>
                </summary>
                <div class="faq-rich-answer">
                  <p>${safeText(item.answer)}</p>
                </div>
              </details>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section faq-cta-block reveal reveal-up">
      <div class="coverage-cta-shell">
        <p class="eyebrow">Besoin d’un échange rapide ?</p>
        <h2>On vous répond clairement avant de lancer votre projet.</h2>
        <p>Appelez-nous ou envoyez une demande de devis pour obtenir un premier retour rapide sur votre chantier.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#quote-popup" data-open-quote>Demander un devis</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
    </section>
  `
}
