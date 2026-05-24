import { couvertureImage, logoImage, maconnerieImage, peintureExterieureImage } from '../models/media-model'
import { safeList, safeText } from './view-helpers'

export function aboutPageMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`
  const about = content.about || {}
  const pillars = safeList(about.pillars).length ? safeList(about.pillars) : [
    {
      title: 'Écoute',
      text: 'Chaque chantier commence par l’écoute, le conseil et une lecture claire du besoin.',
    },
    {
      title: 'Devis clair',
      text: 'Les devis sont détaillés, expliqués et pensés pour éviter les mauvaises surprises.',
    },
    {
      title: 'Travail soigné',
      text: 'Les interventions sont menées avec soin, propreté et respect des règles de l’art.',
    },
  ]
  const skills = safeList(about.skills).length ? safeList(about.skills) : [
    {
      title: 'Toiture et couverture',
      text:
        'Travaux de toiture, détection de fuites, étanchéité et solutions durables pour protéger votre foyer.',
      image: couvertureImage,
    },
    {
      title: 'Peinture intérieure et extérieure',
      text:
        'Rafraîchissement des espaces, façades, supports préparés et finitions soignées.',
      image: peintureExterieureImage,
    },
    {
      title: 'Maçonnerie et finitions',
      text:
        'Petites reprises, remise en état, finitions précises et ouvrages plus solides visuellement.',
      image: maconnerieImage,
    },
  ]
  const aboutSkillImages = [couvertureImage, peintureExterieureImage, maconnerieImage]

  return `
    <section class="about-hero reveal is-visible">
      <div class="about-hero-copy">
        <p class="eyebrow hero-entrance hero-entrance-1">${about.heroEyebrow || 'Entreprise artisanale'}</p>
        <h1 class="hero-entrance hero-entrance-2">${about.heroTitle || 'Artisan Michel Rénovation, savoir-faire local en Île-de-France.'}</h1>
        <p class="hero-entrance hero-entrance-3">
          ${about.heroDescription || 'Bienvenue chez <span class="brand-gradient-text">Artisan Michel Rénovation</span>, votre partenaire de confiance pour la valorisation et la protection de votre habitat. Basés à Deuil-la-Barre, nous mettons notre expertise technique au service de vos projets de rénovation avec une exigence de qualité constante.'}
        </p>
        <div class="hero-actions hero-entrance hero-entrance-4">
          <a class="button button-primary" href="#quote-popup" data-open-quote>${content.site.ctaPrimary}</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
      <div class="about-hero-card hero-entrance hero-entrance-5">
        <img src="${logoImage}" alt="${content.site.name}" />
        <span>${about.cardEyebrow || 'Deuil-la-Barre'}</span>
        <strong>${about.cardTitle || 'Intervention en Île-de-France'}</strong>
      </div>
    </section>

    <section class="section about-story reveal reveal-up">
      <div class="about-story-copy reveal reveal-left">
        <p class="eyebrow">${about.storyEyebrow || 'Proche de ses clients'}</p>
        <h2>${about.storyTitle || 'Une entreprise artisanale fondée sur la confiance.'}</h2>
        <p>${about.storyFirst || 'Derrière <span class="brand-gradient-text">Artisan Michel Rénovation</span>, il y a avant tout la passion d’un métier et un engagement fort envers les habitants d’Île-de-France.'}</p>
        <p>${about.storySecond || 'Chaque chantier est unique : nous privilégions la proximité, l’écoute et le conseil personnalisé. Une rénovation réussie repose sur une relation de confiance, avec un interlocuteur unique et une communication fluide tout au long des travaux.'}</p>
      </div>
      <div class="about-story-media reveal reveal-right">
        <img src="${couvertureImage}" alt="Travaux de rénovation et couverture" loading="lazy" />
      </div>
    </section>

    <section class="section about-skills reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">${about.skillsEyebrow || 'Savoir-faire polyvalent'}</p>
        <h2>${about.skillsTitle || 'De la protection du toit à l’embellissement des murs.'}</h2>
      </div>
      <div class="about-skill-grid">
        ${skills
          .map(
            (skill, index) => `
              <article class="about-skill-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.08}s">
                <img src="${safeText(skill.image) || aboutSkillImages[index % aboutSkillImages.length]}" alt="${safeText(skill.title, 'Savoir-faire')}" loading="lazy" />
                <div>
                  <span>0${index + 1}</span>
                  <h3>${safeText(skill.title, 'Savoir-faire')}</h3>
                  <p>${safeText(skill.text)}</p>
                </div>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section about-pillars reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">${about.pillarsEyebrow || 'Une intervention claire'}</p>
        <h2>${about.pillarsTitle || 'Sérieux, propreté et devis lisible.'}</h2>
      </div>
      <div class="about-pillar-grid">
        ${pillars
          .map(
            (pillar, index) => `
              <article class="about-pillar-card reveal reveal-up" style="--delay:${index * 0.08}s">
                <span>${safeText(pillar.title, 'Engagement')}</span>
                <p>${safeText(pillar.text)}</p>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section about-zone reveal reveal-up">
      <div class="coverage-cta-shell">
        <p class="eyebrow">${about.zoneEyebrow || 'Zone d’intervention'}</p>
        <h2>${about.zoneTitle || 'Basés à Deuil-la-Barre, nous intervenons en Île-de-France.'}</h2>
        <p>${about.zoneDescription || 'Que votre projet concerne une toiture, une façade, une pièce intérieure ou des reprises de maçonnerie, nous nous déplaçons pour évaluer vos besoins et proposer des solutions adaptées.'}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#quote-popup" data-open-quote>Discutons de vos travaux</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
    </section>
  `
}
