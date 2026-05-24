import {
  couvertureImage,
  detectionFuiteImage,
  etancheiteImage,
  fenetreToitImage,
  heroImages,
  isolationToitureImage,
  maconnerieImage,
  maconnerieExterneApres,
  maconnerieExterneAvant,
  maconnerieInterneApres,
  maconnerieInterneAvant,
  nettoyageDemoussageImage,
  peintureExterieureImage,
  peintureInterieureImage,
  poseToitureNeuveImage,
  zinguerieImage,
} from '../models/media-model'
import { editableList, safeText, textToList } from './view-helpers'

export function couverturePageMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`
  const emailHref = `mailto:${content.site.email}`
  const page = content.pages?.couverture || {}

  const defaultSections = [
    {
      title: 'Détection de fuites et réparations ciblées',
      text:
        "Quand une infiltration apparaît, l'objectif est d'intervenir vite, de sécuriser la zone et de corriger l'origine du problème sans alourdir inutilement le chantier.",
      bullets: [
        'Recherche de fuite visible ou ponctuelle',
        "Remplacement d'éléments abîmés ou déplacés",
        'Réparation locale pour stopper rapidement les infiltrations',
      ],
      image: detectionFuiteImage,
      alt: 'Détection de fuite sur toiture',
    },
    {
      title: 'Pose de toiture neuve et rénovation complète',
      text:
        "Pour une construction neuve ou une toiture fatiguée, la prestation couvre la remise à niveau de l'ensemble avec une lecture claire des besoins, des matériaux et des finitions.",
      bullets: [
        'Pose de toiture neuve',
        'Réfection partielle ou complète',
        'Rendu propre et cohérent avec l’existant',
      ],
      image: poseToitureNeuveImage,
      alt: 'Pose de toiture neuve',
    },
    {
      title: 'Nettoyage, démoussage et entretien durable',
      text:
        "L'entretien régulier aide à prolonger la durée de vie de la toiture, à garder un aspect net et à limiter les dégradations liées à l'humidité ou aux végétations.",
      bullets: [
        'Nettoyage de surface et remise en état visuelle',
        'Démoussage soigné selon le support',
        'Entretien pour préserver la tenue dans le temps',
      ],
      image: nettoyageDemoussageImage,
      alt: 'Nettoyage et démoussage de toiture',
    },
    {
      title: 'Étanchéité, zinguerie et raccords sensibles',
      text:
        "Les points techniques comme les raccords, les solins, les noues ou les évacuations demandent un travail précis pour protéger durablement la maison contre l'eau.",
      bullets: [
        'Travaux d’étanchéité localisés',
        'Finitions de zinguerie et raccords',
        'Protection des zones les plus exposées',
      ],
      image: etancheiteImage,
      alt: 'Travaux d’étanchéité',
    },
    {
      title: 'Fenêtres de toit et isolation de toiture',
      text:
        "Au-delà de la couverture elle-même, la toiture peut aussi gagner en confort et en performance avec des ouvertures bien intégrées et une isolation mieux pensée.",
      bullets: [
        'Création ou remplacement de fenêtre de toit',
        'Intégration propre dans la couverture',
        'Isolation de toiture pour améliorer le confort',
      ],
      image: fenetreToitImage,
      alt: 'Fenêtre de toit',
      secondaryImage: isolationToitureImage,
      secondaryAlt: 'Isolation de toiture',
    },
    {
      title: 'Finitions techniques et zinguerie',
      text:
        "Les finitions métalliques et les éléments de zinguerie participent directement à la bonne évacuation des eaux et à la qualité générale du chantier.",
      bullets: [
        'Habillages et raccords métalliques',
        'Évacuation de l’eau plus fiable',
        'Finitions précises et durables',
      ],
      image: zinguerieImage,
      alt: 'Zinguerie et finitions de toiture',
    },
  ]

  const sections = editableList(page.sections, defaultSections)

  const defaultProblemCards = [
    {
      title: 'Fuites et infiltrations',
      text: "Localisation rapide et correction ciblée pour protéger l'intérieur sans laisser le problème s'installer.",
    },
    {
      title: 'Toiture vieillissante',
      text: 'Rénovation partielle ou complète quand la couverture perd en tenue, en sécurité ou en aspect.',
    },
    {
      title: 'Raccords et étanchéité',
      text: "Traitement des zones sensibles pour fiabiliser l'ensemble et limiter les entrées d'eau.",
    },
    {
      title: 'Confort thermique',
      text: "Isolation et finitions mieux pensées pour gagner en protection, en confort et en performance.",
    },
  ]
  const problemCards = editableList(page.cards, defaultProblemCards)

  return `
    <section class="coverage-hero reveal is-visible">
      <div class="coverage-hero-copy">
        <p class="coverage-kicker hero-entrance hero-entrance-1">${safeText(page.heroEyebrow, 'Service couverture')}</p>
        <h1 class="hero-entrance hero-entrance-2">${safeText(page.heroTitle, 'Travaux de couverture fiables et durables.')}</h1>
        <p class="coverage-hero-text hero-entrance hero-entrance-3">
          ${safeText(
            page.heroDescription,
            'Fuite, rénovation, étanchéité, zinguerie, isolation ou entretien : un accompagnement complet pour protéger votre habitat et améliorer la tenue de votre toiture dans le temps.',
          )}
        </p>
        <div class="hero-actions hero-entrance hero-entrance-4">
          <a class="button button-primary" href="#quote-popup" data-open-quote>${content.site.ctaPrimary}</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
      <div class="coverage-hero-media hero-entrance hero-entrance-5">
        <img src="${couvertureImage}" alt="Travaux de couverture" loading="lazy" />
        <div class="coverage-floating-card">
          <strong>${safeText(page.heroCardTitle, 'Intervention rapide')}</strong>
          <span>${safeText(page.heroCardText, 'Diagnostic clair, devis gratuit et suivi sérieux sur toute l’Île-de-France.')}</span>
        </div>
      </div>
    </section>

    ${sections
      .map(
        (section, index) => `
          <section class="section coverage-section reveal reveal-up">
            <div class="coverage-split ${index % 2 === 1 ? 'is-reversed' : ''}">
              <div class="coverage-copy reveal ${index % 2 === 1 ? 'reveal-right' : 'reveal-left'}">
                <p class="eyebrow">Couverture</p>
                <h2>${safeText(section.title)}</h2>
                <p>${safeText(section.text)}</p>
                <ul class="coverage-list">
                  ${textToList(section.bullets).map((item) => `<li>${safeText(item)}</li>`).join('')}
                </ul>
              </div>
              <div class="coverage-media reveal ${index % 2 === 1 ? 'reveal-left' : 'reveal-right'}">
                <img src="${safeText(section.image)}" alt="${safeText(section.alt)}" loading="lazy" />
                ${
                  section.secondaryImage
                    ? `<img class="coverage-media-secondary" src="${safeText(section.secondaryImage)}" alt="${safeText(section.secondaryAlt)}" loading="lazy" />`
                    : ''
                }
              </div>
            </div>
          </section>
        `,
      )
      .join('')}

    <section class="section coverage-problems reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Caractéristiques</p>
        <h2>Quels besoins traitons-nous en couverture ?</h2>
      </div>
      <div class="coverage-problem-grid">
        ${problemCards
          .map(
            (item, index) => `
              <article class="coverage-problem-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.06}s">
                <span class="coverage-problem-index">0${index + 1}</span>
                <h3>${safeText(item.title)}</h3>
                <p>${safeText(item.text)}</p>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section coverage-cta reveal reveal-up">
      <div class="coverage-cta-shell">
        <p class="eyebrow">${safeText(page.ctaEyebrow, 'Intervention rapide')}</p>
        <h2>${safeText(page.ctaTitle, 'Demandez une intervention toiture claire, rapide et sérieuse.')}</h2>
        <p>${safeText(page.ctaText, "Estimation gratuite, premier retour rapide et accompagnement simple du diagnostic jusqu'aux finitions.")}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#quote-popup" data-open-quote>Demander un devis</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
    </section>
  `
}

export function maconneriePageMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`
  const page = content.pages?.maconnerie || {}

  const defaultBeforeAfterPairs = maconnerieExterneAvant
    .slice(0, Math.min(maconnerieExterneAvant.length, maconnerieExterneApres.length))
    .map((before, index) => ({
      before: before.src,
      after: maconnerieExterneApres[index].src,
      beforeAlt: before.alt,
      afterAlt: maconnerieExterneApres[index].alt,
      key: index + 1,
    }))
  const beforeAfterPairs = editableList(page.beforeAfterPairs, defaultBeforeAfterPairs)
    .filter((pair) => pair.before && pair.after)

  const defaultInteriorPairs = maconnerieInterneAvant
    .slice(0, Math.min(maconnerieInterneAvant.length, maconnerieInterneApres.length))
    .map((before, index) => ({
      beforeVideo: before.src,
      afterVideo: maconnerieInterneApres[index].src,
      beforeLabel: 'Avant',
      afterLabel: 'Après',
      title: `Rénovation intérieure ${index + 1}`,
    }))

  const interiorPairs = editableList(page.interiorVideos, defaultInteriorPairs)
    .filter((pair) => pair.beforeVideo && pair.afterVideo)

  const exteriorLeadImage = maconnerieExterneApres[0]?.src ?? maconnerieImage
  const renovationImage = maconnerieExterneApres[1]?.src ?? exteriorLeadImage
  const heroImage = heroImages[0] ?? maconnerieImage
  const defaultCards = [
    {
      title: 'Rénovation extérieure',
      text: 'Façades, murets, marches, fissures et surfaces abîmées reprises avec un rendu plus propre et plus durable.',
    },
    {
      title: 'Rénovation intérieure',
      text: 'Travaux intérieurs de reprise, remise en état et rénovation pour retrouver des surfaces nettes et bien finies.',
    },
    {
      title: 'Reprises ciblées',
      text: 'Réparation de zones dégradées, reprises ponctuelles et correction des défauts qui nuisent au rendu ou à la tenue.',
    },
    {
      title: 'Finitions propres',
      text: 'Le chantier ne se limite pas à réparer : il doit aussi laisser un résultat net, cohérent et rassurant.',
    },
  ]
  const serviceCards = editableList(page.cards, defaultCards)

  return `
    <section class="coverage-hero masonry-hero reveal is-visible">
      <div class="coverage-hero-copy">
        <p class="coverage-kicker hero-entrance hero-entrance-1">${safeText(page.heroEyebrow, 'Service maçonnerie')}</p>
        <h1 class="hero-entrance hero-entrance-2">${safeText(page.heroTitle, 'Travaux de<br />maçonnerie soignés.')}</h1>
        <p class="coverage-hero-text hero-entrance hero-entrance-3">
          ${safeText(
            page.heroDescription,
            'Artisan Michel Rénovation intervient pour vos travaux de maçonnerie extérieure et intérieure : reprises, rénovation, remise en état et finitions propres pour un résultat durable.',
          )}
        </p>
        <div class="hero-actions hero-entrance hero-entrance-4">
          <a class="button button-primary" href="#quote-popup" data-open-quote>${content.site.ctaPrimary}</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
      <div class="coverage-hero-media hero-entrance hero-entrance-5">
        <img src="${heroImage}" alt="Travaux de maçonnerie" loading="lazy" />
        <div class="coverage-floating-card">
          <strong>${safeText(page.heroCardTitle, 'Travail garanti')}</strong>
          <span>${safeText(page.heroCardText, 'Devis gratuit, intervention soignée et finitions propres sur chaque chantier.')}</span>
        </div>
      </div>
    </section>

    <section class="section coverage-section reveal reveal-up">
      <div class="coverage-split">
        <div class="coverage-copy reveal reveal-left">
          <p class="eyebrow">${safeText(page.exteriorEyebrow, 'Maçonnerie extérieure')}</p>
          <h2>${safeText(page.exteriorTitle, 'Façades, murets et reprises extérieures.')}</h2>
          <p>
            ${safeText(
              page.exteriorText,
              "Nous réalisons vos travaux de maçonnerie extérieure pour remettre en état les parties abîmées, reprendre les fissures, rénover les façades et redonner un rendu propre, solide et durable à l'ensemble.",
            )}
          </p>
          <ul class="coverage-list">
            <li>Rénovation de façades et surfaces extérieures</li>
            <li>Reprises de murets, marches, seuils et zones fissurées</li>
            <li>Finitions nettes, homogènes et durables</li>
          </ul>
        </div>
        <div class="coverage-media reveal reveal-right">
          <img src="${exteriorLeadImage}" alt="Maçonnerie extérieure rénovée" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section masonry-before-after reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Avant / après</p>
        <h2>Avant / après maçonnerie extérieure.</h2>
      </div>
      <div class="masonry-compare-grid">
        ${beforeAfterPairs
          .map(
            (pair, index) => `
              <article class="masonry-compare-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.05}s">
                <div class="masonry-compare-media" style="--position: 50%" data-compare>
                  <img src="${pair.before}" alt="${safeText(pair.beforeAlt, 'Maçonnerie extérieure avant')}" loading="lazy" />
                  <div class="masonry-compare-after">
                    <img src="${pair.after}" alt="${safeText(pair.afterAlt, 'Maçonnerie extérieure après')}" loading="lazy" />
                  </div>
                  <div class="masonry-compare-divider">
                    <span></span>
                  </div>
                  <input class="masonry-compare-range" type="range" min="0" max="100" value="50" aria-label="Comparer avant et après" />
                </div>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section coverage-section reveal reveal-up">
      <div class="coverage-split is-reversed">
        <div class="coverage-copy reveal reveal-right">
          <p class="eyebrow">${safeText(page.interiorEyebrow, 'Maçonnerie intérieure')}</p>
          <h2>${safeText(page.interiorTitle, 'Maçonnerie intérieure et remise en état.')}</h2>
          <p>
            ${safeText(
              page.interiorText,
              'En intérieur, nous réalisons les reprises, remises en état et rénovations nécessaires pour retrouver des volumes propres, des surfaces nettes et des finitions plus soignées.',
            )}
          </p>
          <ul class="coverage-list">
            <li>Reprises intérieures propres et durables</li>
            <li>Lecture claire du avant / après grâce aux vidéos</li>
            <li>Finitions soignées et remise en état nette</li>
          </ul>
        </div>
        <div class="coverage-media reveal reveal-left">
          <img src="${renovationImage}" alt="Rénovation de maçonnerie" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section masonry-video-section reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Intérieur</p>
        <h2>Avant / après maçonnerie intérieure.</h2>
      </div>
      <div class="masonry-video-grid">
        ${interiorPairs
          .map(
            (pair, index) => `
              <article class="masonry-video-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.06}s">
                <div class="masonry-video-pair">
                  <div class="masonry-video-block">
                    <span>${safeText(pair.beforeLabel, 'Avant')}</span>
                    <video src="${pair.beforeVideo}" controls muted playsinline preload="metadata"></video>
                  </div>
                  <div class="masonry-video-block">
                    <span>${safeText(pair.afterLabel, 'Après')}</span>
                    <video src="${pair.afterVideo}" controls muted playsinline preload="metadata"></video>
                  </div>
                </div>
                <div class="masonry-video-copy">
                  <h3>${pair.title}</h3>
                  <p>Une lecture plus directe du chantier, des volumes et du rendu final après intervention.</p>
                </div>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section coverage-problems reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Prestations</p>
        <h2>Les prestations de maçonnerie les plus demandées.</h2>
      </div>
      <div class="coverage-problem-grid">
        ${serviceCards
          .map(
            (item, index) => `
              <article class="coverage-problem-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.05}s">
                <span class="coverage-problem-index">${String(index + 1).padStart(2, '0')}</span>
                <h3>${safeText(item.title)}</h3>
                <p>${safeText(item.text)}</p>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section coverage-cta reveal reveal-up">
      <div class="coverage-cta-shell">
        <p class="eyebrow">${safeText(page.ctaEyebrow, 'Intervention rapide')}</p>
        <h2>${safeText(page.ctaTitle, 'Demandez une intervention maçonnerie claire et soignée.')}</h2>
        <p>${safeText(page.ctaText, 'Premier échange rapide, devis gratuit et travaux réalisés avec sérieux pour un rendu propre et durable.')}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#quote-popup" data-open-quote>Demander un devis</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
    </section>
  `
}

export function peinturePageMarkup(content) {
  const phoneHref = `tel:${content.site.phone.replace(/\s+/g, '')}`
  const page = content.pages?.peinture || {}

  const defaultPaintingCards = [
    {
      title: 'Peinture extérieure',
      text: 'Façades, boiseries, dessous de toit et surfaces exposées avec une préparation sérieuse et une tenue pensée pour durer.',
    },
    {
      title: 'Peinture intérieure',
      text: 'Murs, plafonds, reprises et finitions soignées pour retrouver des pièces propres, lumineuses et nettes.',
    },
    {
      title: 'Préparation des supports',
      text: 'Nettoyage, reprise des défauts, protection et mise en peinture dans un déroulé clair et propre.',
    },
    {
      title: 'Finitions durables',
      text: 'Un rendu visuel soigné, cohérent avec l’existant, et pensé pour garder sa tenue dans le temps.',
    },
  ]
  const paintingCards = editableList(page.cards, defaultPaintingCards)
  const defaultPaintingSections = [
    {
      eyebrow: 'Peinture extérieure',
      title: 'Façades, boiseries et surfaces exposées.',
      text:
        'Nous intervenons sur les supports extérieurs pour rénover l’aspect du bâti, protéger les surfaces et retrouver un rendu plus net, plus homogène et plus durable malgré les contraintes climatiques.',
      bullets: [
        'Préparation sérieuse des surfaces avant peinture',
        'Travaux sur façades, boiseries et éléments extérieurs',
        'Finition propre et meilleure tenue dans le temps',
      ],
      image: peintureExterieureImage,
      alt: 'Peinture extérieure',
    },
    {
      eyebrow: 'Peinture intérieure',
      title: 'Murs, plafonds et finitions intérieures.',
      text:
        'En intérieur, l’objectif est de retrouver des pièces lumineuses, propres et agréables à vivre, grâce à une mise en peinture soignée, une bonne préparation et une finition nette dans chaque volume.',
      bullets: [
        'Peinture intérieure avec chantier propre et protégé',
        'Reprises, remise en état et finitions régulières',
        'Résultat clair, soigné et cohérent avec l’existant',
      ],
      image: peintureInterieureImage,
      alt: 'Peinture intérieure',
    },
  ]
  const paintingSections = editableList(page.sections, defaultPaintingSections)

  return `
    <section class="coverage-hero painting-hero reveal is-visible">
      <div class="coverage-hero-copy">
        <p class="coverage-kicker hero-entrance hero-entrance-1">${safeText(page.heroEyebrow, 'Service peinture')}</p>
        <h1 class="hero-entrance hero-entrance-2">${safeText(page.heroTitle, 'Travaux de<br />peinture soignés.')}</h1>
        <p class="coverage-hero-text hero-entrance hero-entrance-3">
          ${safeText(
            page.heroDescription,
            'Artisan Michel Rénovation réalise vos travaux de peinture intérieure et extérieure avec une préparation sérieuse des supports, un chantier propre et un rendu net jusque dans les finitions.',
          )}
        </p>
        <div class="hero-actions hero-entrance hero-entrance-4">
          <a class="button button-primary" href="#quote-popup" data-open-quote>${content.site.ctaPrimary}</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
      <div class="coverage-hero-media hero-entrance hero-entrance-5">
        <img src="${peintureExterieureImage}" alt="Travaux de peinture extérieure" loading="lazy" />
        <img class="coverage-media-secondary" src="${peintureInterieureImage}" alt="Travaux de peinture intérieure" loading="lazy" />
        <div class="coverage-floating-card">
          <strong>${safeText(page.heroCardTitle, 'Rendu propre')}</strong>
          <span>${safeText(page.heroCardText, 'Devis gratuit, préparation soignée et finitions nettes pour l’intérieur comme l’extérieur.')}</span>
        </div>
      </div>
    </section>

    ${paintingSections
      .map(
        (section, index) => `
          <section class="section coverage-section reveal reveal-up">
            <div class="coverage-split ${index % 2 === 1 ? 'is-reversed' : ''}">
              <div class="coverage-copy reveal ${index % 2 === 1 ? 'reveal-right' : 'reveal-left'}">
                <p class="eyebrow">${safeText(section.eyebrow, 'Peinture')}</p>
                <h2>${safeText(section.title)}</h2>
                <p>${safeText(section.text)}</p>
                <ul class="coverage-list">
                  ${textToList(section.bullets).map((item) => `<li>${safeText(item)}</li>`).join('')}
                </ul>
              </div>
              <div class="coverage-media reveal ${index % 2 === 1 ? 'reveal-left' : 'reveal-right'}">
                <img src="${safeText(section.image)}" alt="${safeText(section.alt, section.title)}" loading="lazy" />
              </div>
            </div>
          </section>
        `,
      )
      .join('')}

    <section class="section coverage-problems reveal reveal-up">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Prestations</p>
        <h2>Les interventions peinture les plus demandées.</h2>
      </div>
      <div class="coverage-problem-grid">
        ${paintingCards
          .map(
            (item, index) => `
              <article class="coverage-problem-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--delay:${index * 0.06}s">
                <span class="coverage-problem-index">0${index + 1}</span>
                <h3>${safeText(item.title)}</h3>
                <p>${safeText(item.text)}</p>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section coverage-cta reveal reveal-up">
      <div class="coverage-cta-shell">
        <p class="eyebrow">${safeText(page.ctaEyebrow, 'Intervention rapide')}</p>
        <h2>${safeText(page.ctaTitle, 'Demandez des travaux de peinture clairs et soignés.')}</h2>
        <p>${safeText(page.ctaText, 'Premier échange rapide, devis gratuit et accompagnement simple pour vos projets intérieurs et extérieurs.')}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#quote-popup" data-open-quote>Demander un devis</a>
          <a class="button button-secondary" href="${phoneHref}">Appeler maintenant</a>
        </div>
      </div>
    </section>
  `
}
