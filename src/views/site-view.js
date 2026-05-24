import { setupInteractions } from '../controllers/site-controller'
import { faqItems, pageContent } from '../models/content-model'
import { aboutPageMarkup } from './about-view'
import { blogPageMarkup, blogPostPageMarkup, shouldShowBlogPost } from './blog-view'
import { contactPageMarkup } from './contact-view'
import { faqPageMarkup } from './faq-view'
import { homeMarkup } from './home-view'
import { footerMarkup, floatingCallMarkup, headerMarkup, quoteModalMarkup } from './layout-view'
import { legalPageMarkup } from './legal-view'
import { couverturePageMarkup, maconneriePageMarkup, peinturePageMarkup } from './service-pages-view'
import { safeList, safeText } from './view-helpers'

function standardPageMarkup(page, content) {
  if (page === 'about') {
    return aboutPageMarkup(content)
  }

  if (page === 'couverture') {
    return couverturePageMarkup(content)
  }

  if (page === 'maconnerie') {
    return maconneriePageMarkup(content)
  }

  if (page === 'peinture') {
    return peinturePageMarkup(content)
  }

  if (page === 'faq') {
    return faqPageMarkup(content)
  }

  if (page === 'blog') {
    if (shouldShowBlogPost()) {
      return blogPostPageMarkup(content)
    }

    return blogPageMarkup(content)
  }

  if (page === 'blog-post') {
    return blogPostPageMarkup(content)
  }

  if (page === 'contact') {
    return contactPageMarkup(content)
  }

  if (page === 'mentions-legales') {
    return legalPageMarkup(content)
  }

  const pageInfo = pageContent[page]
  const relatedServices = safeList(content.services).slice(0, 3)

  const faqMarkup =
    page === 'faq'
      ? `
        <div class="faq-list">
          ${faqItems
            .map(
              (item, index) => `
                <article class="faq-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.08}s">
                  <h3>${safeText(item.question, 'Question fréquente')}</h3>
                  <p>${safeText(item.answer)}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      `
      : `
        <div class="info-grid">
          ${relatedServices
            .map(
              (service, index) => `
                <article class="info-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.08}s">
                  <h3>${safeText(service.title, 'Service')}</h3>
                  <p>${safeText(service.description)}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      `

  return `
    <section class="page-hero reveal is-visible">
      <p class="eyebrow hero-entrance hero-entrance-1">${pageInfo.eyebrow}</p>
      <h1 class="hero-entrance hero-entrance-2">${pageInfo.heading}</h1>
      <p class="page-description hero-entrance hero-entrance-3">${pageInfo.description}</p>
      <div class="hero-actions hero-entrance hero-entrance-4">
        <a class="button button-primary" href="#quote-popup" data-open-quote>${content.site.ctaPrimary}</a>
        <a class="button button-secondary" href="/index.html">Retour à l'accueil</a>
      </div>
    </section>

    <section class="section reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">${pageInfo.title}</p>
        <h2>Une page dédiée pour mieux présenter le service et mieux convertir.</h2>
      </div>
      ${faqMarkup}
    </section>
  `
}

export function renderSite(content) {
  const app = document.querySelector('#app')
  const page = document.body.dataset.page || 'home'

  app.innerHTML = `
    <div class="page-shell ${page === 'home' ? 'page-home' : ''}">
      <div class="background-grid"></div>
      <div class="orb orb-a"></div>
      <div class="orb orb-b"></div>
      <div class="orb orb-c"></div>
      ${headerMarkup(content, page)}
      <main>
        ${page === 'home' ? homeMarkup(content) : standardPageMarkup(page, content)}
      </main>
      ${quoteModalMarkup(content)}
      ${floatingCallMarkup(content)}
      ${footerMarkup(content)}
    </div>
  `

  setupInteractions()
}
