import {
  couvertureImage,
  detectionFuiteImage,
  etancheiteImage,
  maconnerieImage,
  nettoyageDemoussageImage,
  peintureExterieureImage,
  peintureInterieureImage,
  poseToitureNeuveImage,
} from '../models/media-model'
import { articleBodyMarkup, safeText } from './view-helpers'

function articleHref(article) {
  return `/blog.html?article=${encodeURIComponent(safeText(article.slug, 'reperer-fuite-toiture'))}`
}

export function shouldShowBlogPost() {
  return Boolean(new URLSearchParams(window.location.search).get('article'))
}

export function blogPageMarkup(content) {
  const articles = content.blog?.length
    ? content.blog
    : [
        {
          title: 'Quand refaire sa toiture ?',
          excerpt: "Les signes qui montrent qu'un simple entretien ne suffit plus et qu'une reprise devient urgente.",
          date: 'Avril 2026',
          readingTime: '3 min',
        },
      ]

  const blogImages = [
    detectionFuiteImage,
    couvertureImage,
    nettoyageDemoussageImage,
    peintureExterieureImage,
    peintureInterieureImage,
    maconnerieImage,
    etancheiteImage,
    poseToitureNeuveImage,
  ]

  return `
    <section class="section section-blog-list blog-index reveal is-visible">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Blog rénovation</p>
        <h1>Conseils couverture, peinture et maçonnerie en Île-de-France.</h1>
      </div>
      <div class="blog-grid">
        ${articles
          .map(
            (article, index) => `
              <article class="blog-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.06}s">
                <div class="blog-card-media">
                  <img src="${safeText(article.coverImage) || blogImages[index % blogImages.length]}" alt="${safeText(article.title, 'Article conseil')}" loading="lazy" />
                </div>
                <div class="blog-card-copy">
                <span>${safeText(article.category, 'Conseil')} • ${safeText(article.date, 'Article')} • ${safeText(article.readingTime, 'Lecture')}</span>
                  <h3>${safeText(article.title, 'Article conseil')}</h3>
                  <p>${safeText(article.excerpt)}</p>
              <a class="blog-read-link" href="${articleHref(article)}">Lire l'article</a>
                </div>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>
  `
}

export function blogPostPageMarkup(content) {
  const slug = new URLSearchParams(window.location.search).get('article') || document.body.dataset.slug
  const articles = content.blog || []
  const article = articles.find((item) => item.slug === slug) || articles[0]
  const articleIndex = Math.max(0, articles.findIndex((item) => item.slug === article?.slug))
  const blogImages = [
    detectionFuiteImage,
    couvertureImage,
    nettoyageDemoussageImage,
    peintureExterieureImage,
    peintureInterieureImage,
    maconnerieImage,
    etancheiteImage,
    poseToitureNeuveImage,
  ]

  if (!article) {
    return `
      <section class="page-hero reveal is-visible">
        <p class="eyebrow">Blog</p>
        <h1>Article introuvable.</h1>
        <a class="button button-primary" href="/blog.html">Retour au blog</a>
      </section>
    `
  }

  return `
    <article class="blog-post reveal is-visible">
      <a class="blog-back-link" href="/blog.html">Retour au blog</a>
      <header class="blog-post-header">
        <p class="eyebrow">${article.category || 'Conseil rénovation'}</p>
        <h1>${safeText(article.title, 'Article conseil')}</h1>
        <p>${safeText(article.excerpt)}</p>
        <span>${safeText(article.date, 'Article')} • ${safeText(article.readingTime, 'Lecture')}</span>
      </header>
      <figure class="blog-post-cover">
        <img src="${safeText(article.coverImage) || blogImages[articleIndex % blogImages.length]}" alt="${safeText(article.title, 'Article conseil')}" loading="lazy" />
      </figure>
      <div class="blog-post-content">
        ${articleBodyMarkup(article)}
      </div>
    </article>
  `
}
