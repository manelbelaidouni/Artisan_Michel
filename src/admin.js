import './style.css'
import {
  couvertureImage,
  detectionFuiteImage,
  etancheiteImage,
  galleryPhotos,
  maconnerieImage,
  maconnerieExterneApres,
  maconnerieExterneAvant,
  maconnerieInterneApres,
  maconnerieInterneAvant,
  nettoyageDemoussageImage,
  peintureExterieureImage,
  peintureInterieureImage,
  poseToitureNeuveImage,
} from './models/media-model.js'
import { serviceShowcase } from './models/content-model.js'

const adminApp = document.querySelector('#admin-app')

const state = {
  user: null,
  content: null,
  savedContent: null,
  posts: [],
  quotes: [],
}

const blogFallbackImages = [
  detectionFuiteImage,
  couvertureImage,
  nettoyageDemoussageImage,
  peintureExterieureImage,
  peintureInterieureImage,
  maconnerieImage,
  etancheiteImage,
  poseToitureNeuveImage,
]

async function api(path, options = {}) {
  const isFormData = options.body instanceof FormData
  const response = await fetch(path, {
    credentials: 'include',
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers || {}),
    },
    ...options,
  })

  if (response.status === 204) return null

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || 'Une erreur est survenue.')
  }

  return data
}

function deepSet(target, path, value) {
  const keys = path.split('.')
  const lastKey = keys.pop()
  const container = keys.reduce((acc, key) => {
    acc[key] = acc[key] ?? {}
    return acc[key]
  }, target)
  container[lastKey] = value
}

function deepGet(target, path) {
  return path.split('.').reduce((acc, key) => acc?.[key], target)
}

function loginTemplate() {
  return `
    <div class="admin-login-shell">
      <form class="admin-login-card" id="admin-login-form">
        <p class="eyebrow">Administration</p>
        <h1>Connexion à l’espace admin</h1>
        <p>Connectez-vous pour gérer le contenu, les articles et les demandes de devis en ligne.</p>
        <label>Email<input name="email" type="email" placeholder="admin@artisan-michel-renovation.fr" required /></label>
        <label>Mot de passe<input name="password" type="password" placeholder="Votre mot de passe" required /></label>
        <button class="button button-primary" type="submit">Se connecter</button>
        <p class="admin-inline-message" id="admin-login-message"></p>
      </form>
    </div>
  `
}

function repeatItem(type, item, index, fields, titlePrefix) {
  const serviceDefault = type === 'services'
    ? serviceShowcase.find((service) => service.key === item.title || service.href === item.href)?.media
    : ''
  const galleryDefault = type === 'gallery' ? item.src : ''
  const previewSource = item.image || item.coverImage || item.before || item.after || item.beforeVideo || item.afterVideo || galleryDefault || serviceDefault || ''
  const preview = previewSource
    ? `<img class="admin-media-preview" src="${previewSource}" alt="Aperçu" />`
    : ''

  return `
    <article class="repeat-card" data-repeat-type="${type}" data-repeat-index="${index}">
      <div class="editor-header">
        <div>
          <h3>${titlePrefix} ${index + 1}</h3>
          <p>Modifiez les champs utiles, puis cliquez sur “Enregistrer le site”.</p>
        </div>
        <div class="admin-inline-actions">
          <button class="button button-ghost move-repeat-item" data-direction="-1" type="button">Monter</button>
          <button class="button button-ghost move-repeat-item" data-direction="1" type="button">Descendre</button>
          <button class="button button-ghost remove-repeat-item" type="button">Supprimer</button>
        </div>
      </div>
      ${preview}
      <div class="editor-grid">
        ${fields
          .map((field) => {
            const value = item[field.name] ?? ''
            const input = field.asset
              ? `<input class="admin-asset-path" data-repeat-field="${field.name}" value="${value}" placeholder="Aucun fichier choisi" readonly />`
              : field.type === 'select'
                ? `<select data-repeat-field="${field.name}">${(field.options || [])
                  .map(
                    (option) => `<option value="${option.value}" ${String(value || '') === String(option.value) ? 'selected' : ''}>${option.label}</option>`,
                  )
                  .join('')}</select>`
              : field.type === 'textarea'
                ? `<textarea rows="${field.rows || 3}" data-repeat-field="${field.name}">${value}</textarea>`
                : `<input data-repeat-field="${field.name}" value="${value}" placeholder="${field.placeholder || ''}" />`
            const upload = field.asset
              ? `<label class="admin-upload-button">${field.uploadLabel || 'Choisir un fichier'}<input class="asset-upload" data-asset-target="${field.name}" type="file" accept="${field.accept || 'image/*,video/*'}" /></label>`
              : ''

            return `<label class="${field.full ? 'full' : ''}">${field.label}${input}${upload}</label>`
          })
          .join('')}
      </div>
    </article>
  `
}

function postItem(post, index) {
  const fallbackImage = blogFallbackImages[index % blogFallbackImages.length]
  const previewSource = post.cover_image || post.coverImage || fallbackImage
  const hasCustomImage = Boolean(post.cover_image || post.coverImage)
  post.cover_image = previewSource
  const imageLabel = hasCustomImage ? 'Image de couverture' : 'Image par défaut du site'
  const imagePreview = previewSource
    ? `<img class="admin-media-preview" src="${post.cover_image}" alt="Aperçu de l’article ${index + 1}" />`
    : '<div class="admin-media-placeholder">Aucune image de couverture</div>'

  return `
    <article class="repeat-card" data-post-id="${post.id ?? ''}">
      <div class="editor-header">
        <div>
          <h3>Article ${index + 1}</h3>
          <p>Rédigez l’article, ajoutez une image, puis publiez quand il est prêt.</p>
        </div>
        <div class="admin-inline-actions">
          <button class="button button-secondary save-post" type="button">Enregistrer</button>
          ${post.id ? '<button class="button button-ghost remove-post" type="button">Supprimer</button>' : ''}
        </div>
      </div>
      ${imagePreview}
      <div class="editor-grid">
        <label>Titre<input data-post-field="title" value="${post.title ?? ''}" /></label>
        <label>Adresse de l’article
          <span class="field-help">Optionnel. Exemple : entretien-toiture. Laissez vide pour générer automatiquement.</span>
          <input data-post-field="slug" value="${post.slug ?? ''}" />
        </label>
        <label>Statut
          <select data-post-field="status">
            <option value="draft" ${post.status === 'draft' ? 'selected' : ''}>Brouillon</option>
            <option value="published" ${post.status === 'published' ? 'selected' : ''}>Publié sur le site</option>
          </select>
        </label>
        <label>Image de couverture
          <span class="field-help">Choisissez une image, le champ se remplit tout seul.</span>
          <input data-post-field="coverImage" value="${post.cover_image ?? ''}" />
          <input class="post-asset-upload" type="file" accept="image/*" />
        </label>
        <label class="full">Résumé<textarea rows="3" data-post-field="excerpt">${post.excerpt ?? ''}</textarea></label>
        <label class="full">Contenu<textarea rows="8" data-post-field="content">${post.content ?? ''}</textarea></label>
      </div>
    </article>
  `
}

function quoteRow(quote) {
  return `
    <tr data-quote-id="${quote.id}">
      <td>${quote.first_name} ${quote.last_name}</td>
      <td>${quote.service}</td>
      <td>${quote.phone}</td>
      <td>${quote.email}</td>
      <td>${quote.address}</td>
      <td>${new Date(quote.created_at).toLocaleDateString('fr-FR')}</td>
      <td>
        <select class="quote-status-select">
          <option value="new" ${quote.status === 'new' ? 'selected' : ''}>Nouveau</option>
          <option value="reviewed" ${quote.status === 'reviewed' ? 'selected' : ''}>Relu</option>
          <option value="closed" ${quote.status === 'closed' ? 'selected' : ''}>Clos</option>
        </select>
      </td>
    </tr>
    <tr class="quote-row-detail">
      <td colspan="7">${quote.message || 'Aucun message complémentaire.'}</td>
    </tr>
  `
}

function mediaPreviewMarkup(src) {
  if (!src) return ''

  return src.match(/\.(mp4|webm|ogg|mov)(\?.*)?$/i)
    ? `<video class="admin-media-preview" src="${src}" muted playsinline preload="metadata"></video>`
    : `<img class="admin-media-preview" src="${src}" alt="Aperçu" />`
}

function updateCardMediaPreview(card, src) {
  if (!card || !src) return

  const currentPreview = card.querySelector('.admin-media-preview, .admin-media-placeholder')
  const markup = mediaPreviewMarkup(src)
  if (!markup) return

  if (currentPreview) {
    currentPreview.outerHTML = markup
    return
  }

  card.querySelector('.editor-header')?.insertAdjacentHTML('afterend', markup)
}

function showSaveSuccessModal() {
  document.querySelector('.admin-success-modal')?.remove()

  document.body.insertAdjacentHTML(
    'beforeend',
    `
      <div class="admin-success-modal" role="dialog" aria-modal="true" aria-labelledby="admin-success-title">
        <div class="admin-success-card">
          <p class="eyebrow">Modifications enregistrées</p>
          <h2 id="admin-success-title">Le site a bien été mis à jour.</h2>
          <p>Les changements sauvegardés sont maintenant visibles sur le site publié.</p>
          <div class="admin-success-actions">
            <a class="button button-primary" href="/" target="_blank" rel="noreferrer">Voir le site publié</a>
            <button class="button button-secondary" data-close-success-modal type="button">Continuer les modifications</button>
          </div>
        </div>
      </div>
    `,
  )

  document.querySelector('[data-close-success-modal]')?.addEventListener('click', () => {
    document.querySelector('.admin-success-modal')?.remove()
  })
}

function dashboardTemplate() {
  return `
    <div class="admin-shell">
      <aside class="admin-sidebar">
        <p class="eyebrow">Administration en ligne</p>
        <h1>Modifier le site simplement</h1>
        <p>Choisissez une rubrique, modifiez les textes ou les images, puis enregistrez. Aucun code à toucher.</p>
        <nav class="admin-nav" aria-label="Rubriques de modification">
          <button class="admin-nav-button is-active" data-admin-tab="accueil" type="button">Accueil</button>
          <button class="admin-nav-button" data-admin-tab="services" type="button">Services</button>
          <button class="admin-nav-button" data-admin-tab="couverture" type="button">Couverture</button>
          <button class="admin-nav-button" data-admin-tab="maconnerie" type="button">Maçonnerie</button>
          <button class="admin-nav-button" data-admin-tab="peinture" type="button">Peinture</button>
          <button class="admin-nav-button" data-admin-tab="about" type="button">À propos</button>
          <button class="admin-nav-button" data-admin-tab="faq" type="button">FAQ</button>
          <button class="admin-nav-button" data-admin-tab="blog" type="button">Blog</button>
          <button class="admin-nav-button" data-admin-tab="quotes" type="button">Demandes de devis</button>
        </nav>
        <div class="admin-actions">
          <button class="button button-primary" id="save-settings" type="button">Enregistrer le site</button>
          <button class="button button-secondary" id="reset-settings" type="button">Annuler les changements</button>
          <a class="button button-secondary" href="/" target="_blank" rel="noreferrer">Voir le site</a>
          <button class="button button-ghost" id="logout-admin" type="button">Se déconnecter</button>
        </div>
        <p class="admin-save-hint">Astuce : les articles ont leur propre bouton “Enregistrer”. Pour le reste du site, utilisez “Enregistrer le site”.</p>
        <p class="admin-note" id="admin-feedback"></p>
      </aside>

      <main class="admin-main">
        <section class="editor-section admin-settings-shell">
          <div class="admin-section-heading">
            <p class="eyebrow">Accueil</p>
            <h2>Textes principaux du site</h2>
            <p>Ces champs modifient les textes visibles en haut de la page d’accueil et les informations générales.</p>
          </div>
          <form id="settings-form" class="editor-form">
            <section class="editor-section admin-panel is-active" data-admin-panel="accueil">
              <h3>Informations générales</h3>
              <div class="editor-grid">
                <label>Nom de l'entreprise<input name="site.name" required /></label>
                <label>Email<input name="site.email" type="email" required /></label>
                <label>Téléphone<input name="site.phone" required /></label>
              </div>
            </section>

            <section class="editor-section admin-panel is-active" data-admin-panel="accueil">
              <h3>Hero</h3>
              <div class="editor-grid">
                <label>Sous-titre<input name="hero.eyebrow" required /></label>
                <label>Titre principal<input name="hero.title" required /></label>
                <label class="full">Ligne intermédiaire<input name="hero.subheadline" /></label>
                <label class="full">Description<textarea name="hero.description" rows="4" required></textarea></label>
                <label class="full">Phrase mise en avant<input name="hero.highlight" required /></label>
              </div>
            </section>

            <section class="editor-section admin-panel is-active" data-admin-panel="accueil">
              <h3>Section d'accueil</h3>
              <div class="editor-grid">
                <label>Petit titre<input name="intro.eyebrow" /></label>
                <label>Grand titre<input name="intro.title" /></label>
                <label class="full">Phrase d'accroche<textarea name="intro.descriptionStart" rows="2"></textarea></label>
                <label class="full">Texte mis en avant<input name="intro.descriptionMiddle" /></label>
                <label class="full">Suite du texte<textarea name="intro.descriptionEnd" rows="3"></textarea></label>
                <label class="full">Texte final<textarea name="intro.descriptionBottom" rows="3"></textarea></label>
              </div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="services">
              <div class="editor-header">
                <div>
                  <p class="eyebrow">Services</p>
                  <h3>Prestations affichées sur le site</h3>
                </div>
                <button class="button button-secondary add-repeat-item" data-repeat-type="services" type="button">Ajouter un service</button>
              </div>
              <div id="services-list" class="repeat-list"></div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="couverture">
              <div class="admin-section-heading">
                <p class="eyebrow">Page interne</p>
                <h2>Couverture</h2>
                <p>Modifiez les textes et images de la page Couverture.</p>
              </div>

              <div class="admin-subsection">
                <div class="editor-grid">
                  <label>Badge hero<input name="pages.couverture.heroEyebrow" /></label>
                  <label>Titre hero<input name="pages.couverture.heroTitle" /></label>
                  <label class="full">Description hero<textarea name="pages.couverture.heroDescription" rows="3"></textarea></label>
                  <label>Titre carte flottante<input name="pages.couverture.heroCardTitle" /></label>
                  <label class="full">Texte carte flottante<textarea name="pages.couverture.heroCardText" rows="2"></textarea></label>
                </div>
                <div class="editor-header">
                  <h4>Sections Couverture</h4>
                  <button class="button button-secondary add-repeat-item" data-repeat-type="pages.couverture.sections" type="button">Ajouter une section</button>
                </div>
                <div id="coverage-page-sections-list" class="repeat-list"></div>
                <div class="editor-header">
                  <h4>Cartes Couverture</h4>
                  <button class="button button-secondary add-repeat-item" data-repeat-type="pages.couverture.cards" type="button">Ajouter une carte</button>
                </div>
                <div id="coverage-page-cards-list" class="repeat-list"></div>
              </div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="maconnerie">
              <div class="admin-section-heading">
                <p class="eyebrow">Page interne</p>
                <h2>Maçonnerie</h2>
                <p>Modifiez les textes et images de la page Maçonnerie.</p>
              </div>

              <div class="admin-subsection">
                <div class="editor-grid">
                  <label>Badge hero<input name="pages.maconnerie.heroEyebrow" /></label>
                  <label>Titre hero<input name="pages.maconnerie.heroTitle" /></label>
                  <label class="full">Description hero<textarea name="pages.maconnerie.heroDescription" rows="3"></textarea></label>
                  <label>Titre carte flottante<input name="pages.maconnerie.heroCardTitle" /></label>
                  <label class="full">Texte carte flottante<textarea name="pages.maconnerie.heroCardText" rows="2"></textarea></label>
                  <label>Petit titre extérieur<input name="pages.maconnerie.exteriorEyebrow" /></label>
                  <label>Titre extérieur<input name="pages.maconnerie.exteriorTitle" /></label>
                  <label class="full">Texte extérieur<textarea name="pages.maconnerie.exteriorText" rows="3"></textarea></label>
                  <label>Petit titre intérieur<input name="pages.maconnerie.interiorEyebrow" /></label>
                  <label>Titre intérieur<input name="pages.maconnerie.interiorTitle" /></label>
                  <label class="full">Texte intérieur<textarea name="pages.maconnerie.interiorText" rows="3"></textarea></label>
                </div>
                <div class="editor-header">
                  <h4>Cartes Maçonnerie</h4>
                  <button class="button button-secondary add-repeat-item" data-repeat-type="pages.maconnerie.cards" type="button">Ajouter une carte</button>
                </div>
                <div id="masonry-page-cards-list" class="repeat-list"></div>
                <div class="editor-header">
                  <h4>Photos avant / après extérieur</h4>
                  <button class="button button-secondary add-repeat-item" data-repeat-type="pages.maconnerie.beforeAfterPairs" type="button">Ajouter un avant / après</button>
                </div>
                <div id="masonry-before-after-list" class="repeat-list"></div>
                <div class="editor-header">
                  <h4>Vidéos avant / après intérieur</h4>
                  <button class="button button-secondary add-repeat-item" data-repeat-type="pages.maconnerie.interiorVideos" type="button">Ajouter une vidéo</button>
                </div>
                <div id="masonry-videos-list" class="repeat-list"></div>
              </div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="peinture">
              <div class="admin-section-heading">
                <p class="eyebrow">Page interne</p>
                <h2>Peinture</h2>
                <p>Modifiez les textes et images de la page Peinture.</p>
              </div>

              <div class="admin-subsection">
                <div class="editor-grid">
                  <label>Badge hero<input name="pages.peinture.heroEyebrow" /></label>
                  <label>Titre hero<input name="pages.peinture.heroTitle" /></label>
                  <label class="full">Description hero<textarea name="pages.peinture.heroDescription" rows="3"></textarea></label>
                  <label>Titre carte flottante<input name="pages.peinture.heroCardTitle" /></label>
                  <label class="full">Texte carte flottante<textarea name="pages.peinture.heroCardText" rows="2"></textarea></label>
                </div>
                <div class="editor-header">
                  <h4>Sections Peinture</h4>
                  <button class="button button-secondary add-repeat-item" data-repeat-type="pages.peinture.sections" type="button">Ajouter une section</button>
                </div>
                <div id="painting-page-sections-list" class="repeat-list"></div>
                <div class="editor-header">
                  <h4>Cartes Peinture</h4>
                  <button class="button button-secondary add-repeat-item" data-repeat-type="pages.peinture.cards" type="button">Ajouter une carte</button>
                </div>
                <div id="painting-page-cards-list" class="repeat-list"></div>
              </div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="accueil">
              <div class="editor-header">
                <h3>Statistiques du hero</h3>
                <button class="button button-secondary add-repeat-item" data-repeat-type="stats" type="button">Ajouter une statistique</button>
              </div>
              <div id="stats-list" class="repeat-list"></div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="accueil">
              <div class="editor-header">
                <h3>Cartes de confiance</h3>
                <button class="button button-secondary add-repeat-item" data-repeat-type="trustPoints" type="button">Ajouter une carte</button>
              </div>
              <div id="trustPoints-list" class="repeat-list"></div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="accueil">
              <div class="editor-header">
                <div>
                  <h3>Galerie photos</h3>
                  <p>Ajoutez, supprimez ou déplacez les photos qui défilent sur la page d’accueil.</p>
                </div>
                <button class="button button-secondary" id="add-gallery-photo" type="button">Ajouter une photo</button>
                <input class="admin-hidden-file" id="gallery-photo-upload" type="file" accept="image/*" />
              </div>
              <div id="gallery-list" class="repeat-list"></div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="accueil">
              <div class="editor-header">
                <div>
                  <h3>Avis clients</h3>
                  <p>Ajoutez les avis visibles sur l’accueil, choisissez la note et publiez seulement ceux que vous voulez afficher.</p>
                </div>
                <button class="button button-secondary add-repeat-item" data-repeat-type="reviews" type="button">Ajouter un avis</button>
              </div>
              <div id="reviews-list" class="repeat-list"></div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="about">
              <div class="admin-section-heading">
                <p class="eyebrow">À propos</p>
                <h2>Modifier la page À propos</h2>
                <p>Ces textes racontent l’entreprise, les engagements et la zone d’intervention.</p>
              </div>
              <div class="editor-grid">
                <label>Badge hero<input name="about.heroEyebrow" /></label>
                <label>Titre hero<input name="about.heroTitle" /></label>
                <label class="full">Description hero<textarea name="about.heroDescription" rows="4"></textarea></label>
                <label>Badge carte<input name="about.cardEyebrow" /></label>
                <label>Titre carte<input name="about.cardTitle" /></label>
                <label>Petit titre histoire<input name="about.storyEyebrow" /></label>
                <label>Titre histoire<input name="about.storyTitle" /></label>
                <label class="full">Paragraphe histoire 1<textarea name="about.storyFirst" rows="3"></textarea></label>
                <label class="full">Paragraphe histoire 2<textarea name="about.storySecond" rows="3"></textarea></label>
                <label>Petit titre savoir-faire<input name="about.skillsEyebrow" /></label>
                <label>Titre savoir-faire<input name="about.skillsTitle" /></label>
                <label>Petit titre engagements<input name="about.pillarsEyebrow" /></label>
                <label>Titre engagements<input name="about.pillarsTitle" /></label>
                <label>Petit titre zone<input name="about.zoneEyebrow" /></label>
                <label>Titre zone<input name="about.zoneTitle" /></label>
                <label class="full">Description zone<textarea name="about.zoneDescription" rows="3"></textarea></label>
              </div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="about">
              <div class="editor-header">
                <h3>Savoir-faire À propos</h3>
                <button class="button button-secondary add-repeat-item" data-repeat-type="about.skills" type="button">Ajouter une compétence</button>
              </div>
              <div id="about-skills-list" class="repeat-list"></div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="about">
              <div class="editor-header">
                <h3>Engagements À propos</h3>
                <button class="button button-secondary add-repeat-item" data-repeat-type="about.pillars" type="button">Ajouter un engagement</button>
              </div>
              <div id="about-pillars-list" class="repeat-list"></div>
            </section>

            <section class="editor-section admin-panel" data-admin-panel="faq">
              <div class="editor-header">
                <div>
                  <p class="eyebrow">FAQ</p>
                  <h3>Questions fréquentes</h3>
                  <p>Ajoutez les questions que les clients posent souvent, puis rédigez une réponse simple.</p>
                </div>
                <button class="button button-secondary add-repeat-item" data-repeat-type="faq" type="button">Ajouter une question</button>
              </div>
              <div id="faq-list" class="repeat-list"></div>
            </section>
          </form>
        </section>

        <section class="editor-section admin-panel" data-admin-panel="blog">
          <div class="editor-header">
            <div>
              <p class="eyebrow">Blog</p>
              <h2>Articles du blog</h2>
              <p>Créez un article, ajoutez une image, puis passez-le en “Publié” quand il doit apparaître sur le site.</p>
            </div>
            <button class="button button-secondary" id="add-post" type="button">Nouvel article</button>
          </div>
          <div id="posts-list" class="repeat-list"></div>
        </section>

        <section class="editor-section admin-panel" data-admin-panel="quotes">
          <div class="admin-section-heading">
            <p class="eyebrow">Demandes</p>
            <h2>Demandes de devis reçues</h2>
            <p>Retrouvez les demandes envoyées depuis le formulaire du site et suivez leur statut.</p>
          </div>
          <div class="admin-table-shell">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Prestation</th>
                  <th>Téléphone</th>
                  <th>Email</th>
                  <th>Adresse</th>
                  <th>Date</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody id="quotes-list"></tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  `
}

function setFeedback(message, isError = false) {
  const feedback = document.querySelector('#admin-feedback')
  if (!feedback) return
  feedback.textContent = message
  feedback.classList.toggle('is-error', isError)
}

function fillSettingsFields(content) {
  document.querySelectorAll('#settings-form [name]').forEach((input) => {
    const value = input.name.split('.').reduce((acc, key) => acc?.[key], content)
    input.value = value ?? ''
  })
}

function readSettingsContent(content) {
  const clone = structuredClone(content)

  document.querySelectorAll('#settings-form [name]').forEach((input) => {
    deepSet(clone, input.name, input.value)
  })

  Object.keys(repeatConfigs).forEach((type) => {
    setRepeatList(clone, type, readRepeatList(type))
  })

  return clone
}

const repeatConfigs = {
  gallery: {
    selector: '#gallery-list',
    label: 'Photo',
    fields: [
      { name: 'src', label: 'Image', full: true, asset: true },
      { name: 'alt', label: 'Description courte de l’image', full: true },
    ],
    create: () => ({ src: '', alt: 'Photo chantier' }),
    fallback: () => galleryPhotos,
  },
  services: {
    selector: '#services-list',
    label: 'Service',
    fields: [
      { name: 'title', label: 'Titre' },
      { name: 'description', label: 'Description', type: 'textarea', full: true },
      { name: 'image', label: 'Image', full: true, asset: true },
      { name: 'alt', label: 'Description courte de l’image', full: true },
    ],
    create: () => ({ title: 'Nouveau service', description: '', href: '/', image: '', alt: '' }),
  },
  'pages.couverture.sections': {
    selector: '#coverage-page-sections-list',
    label: 'Section couverture',
    fields: [
      { name: 'title', label: 'Titre', full: true },
      { name: 'text', label: 'Texte', type: 'textarea', rows: 3, full: true },
      { name: 'bulletsText', label: 'Points clés, un par ligne', type: 'textarea', rows: 3, full: true },
      { name: 'image', label: 'Image principale', asset: true },
      { name: 'alt', label: 'Description courte image' },
      { name: 'secondaryImage', label: 'Image secondaire optionnelle', asset: true },
      { name: 'secondaryAlt', label: 'Description image secondaire' },
    ],
    create: () => ({
      title: 'Nouvelle section couverture',
      text: 'Texte à compléter.',
      bulletsText: 'Point clé 1\nPoint clé 2\nPoint clé 3',
      image: '',
      alt: '',
      secondaryImage: '',
      secondaryAlt: '',
    }),
  },
  'pages.couverture.cards': {
    selector: '#coverage-page-cards-list',
    label: 'Carte couverture',
    fields: [
      { name: 'title', label: 'Titre' },
      { name: 'text', label: 'Texte', type: 'textarea', rows: 3, full: true },
    ],
    create: () => ({ title: 'Nouveau besoin', text: 'Texte à compléter.' }),
  },
  'pages.maconnerie.cards': {
    selector: '#masonry-page-cards-list',
    label: 'Carte maçonnerie',
    fields: [
      { name: 'title', label: 'Titre' },
      { name: 'text', label: 'Texte', type: 'textarea', rows: 3, full: true },
    ],
    create: () => ({ title: 'Nouvelle prestation', text: 'Texte à compléter.' }),
  },
  'pages.maconnerie.beforeAfterPairs': {
    selector: '#masonry-before-after-list',
    label: 'Avant / après extérieur',
    fields: [
      { name: 'before', label: 'Photo avant', asset: true, uploadLabel: 'Remplacer la photo avant', accept: 'image/*' },
      { name: 'after', label: 'Photo après', asset: true, uploadLabel: 'Remplacer la photo après', accept: 'image/*' },
      { name: 'beforeAlt', label: 'Description photo avant', full: true },
      { name: 'afterAlt', label: 'Description photo après', full: true },
    ],
    create: () => ({ before: '', after: '', beforeAlt: 'Maçonnerie extérieure avant', afterAlt: 'Maçonnerie extérieure après' }),
    fallback: () => maconnerieExterneAvant
      .slice(0, Math.min(maconnerieExterneAvant.length, maconnerieExterneApres.length))
      .map((before, index) => ({
        before: before.src,
        after: maconnerieExterneApres[index].src,
        beforeAlt: before.alt,
        afterAlt: maconnerieExterneApres[index].alt,
      })),
  },
  'pages.maconnerie.interiorVideos': {
    selector: '#masonry-videos-list',
    label: 'Vidéo avant / après intérieur',
    fields: [
      { name: 'beforeVideo', label: 'Vidéo avant', asset: true, uploadLabel: 'Remplacer la vidéo avant', accept: 'video/*' },
      { name: 'afterVideo', label: 'Vidéo après', asset: true, uploadLabel: 'Remplacer la vidéo après', accept: 'video/*' },
      { name: 'beforeLabel', label: 'Libellé avant' },
      { name: 'afterLabel', label: 'Libellé après' },
    ],
    create: () => ({ beforeVideo: '', afterVideo: '', beforeLabel: 'Avant', afterLabel: 'Après' }),
    fallback: () => maconnerieInterneAvant
      .slice(0, Math.min(maconnerieInterneAvant.length, maconnerieInterneApres.length))
      .map((before, index) => ({
        beforeVideo: before.src,
        afterVideo: maconnerieInterneApres[index].src,
        beforeLabel: 'Avant',
        afterLabel: 'Après',
      })),
  },
  'pages.peinture.sections': {
    selector: '#painting-page-sections-list',
    label: 'Section peinture',
    fields: [
      { name: 'eyebrow', label: 'Petit titre' },
      { name: 'title', label: 'Titre' },
      { name: 'text', label: 'Texte', type: 'textarea', rows: 3, full: true },
      { name: 'bulletsText', label: 'Points clés, un par ligne', type: 'textarea', rows: 3, full: true },
      { name: 'image', label: 'Image', asset: true },
      { name: 'alt', label: 'Description courte image' },
    ],
    create: () => ({
      eyebrow: 'Peinture',
      title: 'Nouvelle section peinture',
      text: 'Texte à compléter.',
      bulletsText: 'Point clé 1\nPoint clé 2\nPoint clé 3',
      image: '',
      alt: '',
    }),
  },
  'pages.peinture.cards': {
    selector: '#painting-page-cards-list',
    label: 'Carte peinture',
    fields: [
      { name: 'title', label: 'Titre' },
      { name: 'text', label: 'Texte', type: 'textarea', rows: 3, full: true },
    ],
    create: () => ({ title: 'Nouvelle intervention', text: 'Texte à compléter.' }),
  },
  stats: {
    selector: '#stats-list',
    label: 'Statistique',
    fields: [
      { name: 'value', label: 'Chiffre affiché' },
      { name: 'label', label: 'Texte sous le chiffre' },
    ],
    create: () => ({ value: '24h', label: 'pour un premier retour' }),
  },
  trustPoints: {
    selector: '#trustPoints-list',
    label: 'Carte',
    fields: [
      { name: 'title', label: 'Titre de la carte' },
      { name: 'text', label: 'Petit texte' },
    ],
    create: () => ({ title: 'Nouveau point', text: 'Texte court' }),
  },
  reviews: {
    selector: '#reviews-list',
    label: 'Avis',
    fields: [
      { name: 'author', label: 'Nom affiché' },
      {
        name: 'rating',
        label: 'Nombre d’étoiles',
        type: 'select',
        options: [
          { value: '5', label: '5 étoiles' },
          { value: '4', label: '4 étoiles' },
          { value: '3', label: '3 étoiles' },
          { value: '2', label: '2 étoiles' },
          { value: '1', label: '1 étoile' },
        ],
      },
      {
        name: 'status',
        label: 'Statut',
        type: 'select',
        options: [
          { value: 'published', label: 'Publié' },
          { value: 'draft', label: 'Brouillon' },
        ],
      },
      { name: 'text', label: 'Avis', type: 'textarea', full: true, rows: 4 },
    ],
    create: () => ({ author: 'Client Google', rating: '5', status: 'published', text: 'Nouvel avis à compléter.' }),
  },
  faq: {
    selector: '#faq-list',
    label: 'Question',
    fields: [
      { name: 'question', label: 'Question', full: true },
      { name: 'answer', label: 'Réponse', type: 'textarea', full: true, rows: 4 },
    ],
    create: () => ({ question: 'Nouvelle question ?', answer: 'Réponse à compléter.' }),
  },
  'about.skills': {
    selector: '#about-skills-list',
    label: 'Compétence',
    fields: [
      { name: 'title', label: 'Titre' },
      { name: 'image', label: 'Image', asset: true },
      { name: 'text', label: 'Texte', type: 'textarea', full: true, rows: 3 },
    ],
    create: () => ({ title: 'Nouvelle compétence', text: 'Texte à compléter.', image: '' }),
  },
  'about.pillars': {
    selector: '#about-pillars-list',
    label: 'Engagement',
    fields: [
      { name: 'title', label: 'Titre' },
      { name: 'text', label: 'Texte', type: 'textarea', full: true, rows: 3 },
    ],
    create: () => ({ title: 'Nouvel engagement', text: 'Texte à compléter.' }),
  },
}

function getRepeatList(content, type) {
  const list = deepGet(content, type)
  if (Array.isArray(list) && list.length) return list
  return repeatConfigs[type]?.fallback?.() || []
}

function setRepeatList(content, type, list) {
  deepSet(content, type, list)
}

function readRepeatList(type) {
  return Array.from(document.querySelectorAll(`[data-repeat-type="${type}"]`))
    .map((card) => {
      const item = {}
      card.querySelectorAll('[data-repeat-field]').forEach((input) => {
        item[input.dataset.repeatField] = input.value
      })
      return item
    })
    .filter((item) =>
      Object.values(item).some((value) => value !== undefined && value !== null && String(value).trim() !== ''),
    )
}

function renderRepeat(type, content) {
  const config = repeatConfigs[type]
  const target = document.querySelector(config.selector)
  if (!target) return
  target.innerHTML = getRepeatList(content, type)
    .map((item, index) => repeatItem(type, item, index, config.fields, config.label))
    .join('')
}

function renderRepeatSections(content) {
  Object.keys(repeatConfigs).forEach((type) => renderRepeat(type, content))
}

function renderPosts(posts) {
  document.querySelector('#posts-list').innerHTML = posts.map(postItem).join('')
}

function renderQuotes(quotes) {
  document.querySelector('#quotes-list').innerHTML = quotes.map(quoteRow).join('')
}

async function loadDashboardData() {
  const [{ content }, { posts }, { quotes }] = await Promise.all([
    api('/api/settings'),
    api('/api/admin/posts'),
    api('/api/admin/quotes'),
  ])

  state.content = content
  state.savedContent = structuredClone(content)
  state.posts = posts
  state.quotes = quotes
}

async function ensureSession() {
  try {
    const { user } = await api('/api/auth/me')
    state.user = user
    return true
  } catch {
    state.user = null
    return false
  }
}

function bindLogin() {
  document.querySelector('#admin-login-form')?.addEventListener('submit', async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = Object.fromEntries(formData.entries())
    const message = document.querySelector('#admin-login-message')

    try {
      await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      await renderAdmin()
    } catch (error) {
      message.textContent = error.message
    }
  })
}

function bindAdminTabs() {
  const tabs = document.querySelectorAll('[data-admin-tab]')
  const panels = document.querySelectorAll('[data-admin-panel]')

  const activateTab = (activeTab, shouldScroll = false) => {
    tabs.forEach((item) => item.classList.toggle('is-active', item === activeTab))
    panels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.adminPanel === activeTab.dataset.adminTab)
    })
    if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activateTab(tab, true)
    })
  })

  activateTab(document.querySelector('[data-admin-tab].is-active') || tabs[0])
}

function bindSettingsActions() {
  document.querySelector('#add-gallery-photo')?.addEventListener('click', () => {
    document.querySelector('#gallery-photo-upload')?.click()
  })

  document.querySelector('#gallery-photo-upload')?.addEventListener('change', async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const { path } = await uploadAsset(file)
      state.content = readSettingsContent(state.content)
      const gallery = getRepeatList(state.content, 'gallery')
      gallery.push({
        src: path,
        alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
      })
      setRepeatList(state.content, 'gallery', gallery)
      renderRepeat('gallery', state.content)
      event.target.value = ''
      setFeedback('Photo ajoutée à la galerie. Pensez à enregistrer le site.')
    } catch (error) {
      setFeedback(error.message, true)
    }
  })

  document.querySelector('#save-settings')?.addEventListener('click', async () => {
    try {
      state.content = readSettingsContent(state.content)
      await api('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(state.content),
      })
      state.savedContent = structuredClone(state.content)
      setFeedback('Réglages du site enregistrés avec succès.')
      showSaveSuccessModal()
    } catch (error) {
      setFeedback(error.message, true)
    }
  })

  document.querySelector('#reset-settings')?.addEventListener('click', () => {
    if (!state.savedContent) return

    const shouldReset = window.confirm('Annuler les modifications non enregistrées et revenir à la dernière version sauvegardée ?')
    if (!shouldReset) return

    state.content = structuredClone(state.savedContent)
    fillSettingsFields(state.content)
    renderRepeatSections(state.content)
    setFeedback('Les modifications non enregistrées ont été annulées.')
  })
}

async function uploadAsset(file) {
  const formData = new FormData()
  formData.append('file', file)
  return api('/api/admin/uploads', {
    method: 'POST',
    body: formData,
  })
}

function bindRepeatActions() {
  document.querySelectorAll('.add-repeat-item').forEach((button) => {
    button.addEventListener('click', () => {
      const type = button.dataset.repeatType
      const config = repeatConfigs[type]
      state.content = readSettingsContent(state.content)
      const list = getRepeatList(state.content, type)
      list.push(config.create())
      setRepeatList(state.content, type, list)
      renderRepeat(type, state.content)
    })
  })

  document.querySelector('#settings-form')?.addEventListener('click', (event) => {
    if (event.target.classList.contains('move-repeat-item')) {
      const card = event.target.closest('[data-repeat-type]')
      if (!card) return
      const type = card.dataset.repeatType
      const index = Number(card.dataset.repeatIndex)
      const direction = Number(event.target.dataset.direction)
      state.content = readSettingsContent(state.content)
      const list = getRepeatList(state.content, type)
      const nextIndex = index + direction
      if (nextIndex < 0 || nextIndex >= list.length) return
      const [item] = list.splice(index, 1)
      list.splice(nextIndex, 0, item)
      setRepeatList(state.content, type, list)
      renderRepeat(type, state.content)
      return
    }

    if (!event.target.classList.contains('remove-repeat-item')) return
    const card = event.target.closest('[data-repeat-type]')
    if (!card) return
    const type = card.dataset.repeatType
    const index = Number(card.dataset.repeatIndex)
    state.content = readSettingsContent(state.content)
    const list = getRepeatList(state.content, type)
    list.splice(index, 1)
    setRepeatList(state.content, type, list)
    renderRepeat(type, state.content)
  })

  document.querySelector('#settings-form')?.addEventListener('change', async (event) => {
    if (!event.target.classList.contains('asset-upload')) return
    const file = event.target.files?.[0]
    if (!file) return
    const card = event.target.closest('[data-repeat-type]')
    const targetField = event.target.dataset.assetTarget
    const input = card?.querySelector(`[data-repeat-field="${targetField}"]`)

    try {
      const { path } = await uploadAsset(file)
      if (input) input.value = path
      updateCardMediaPreview(card, path)
      setFeedback('Image envoyée. Pensez à enregistrer le site.')
    } catch (error) {
      setFeedback(error.message, true)
    }
  })
}

function readPostCard(card) {
  return {
    title: card.querySelector('[data-post-field="title"]').value,
    slug: card.querySelector('[data-post-field="slug"]').value,
    excerpt: card.querySelector('[data-post-field="excerpt"]').value,
    content: card.querySelector('[data-post-field="content"]').value,
    coverImage: card.querySelector('[data-post-field="coverImage"]').value,
    status: card.querySelector('[data-post-field="status"]').value,
  }
}

function bindPostActions() {
  document.querySelector('#add-post')?.addEventListener('click', () => {
    state.posts.unshift({
      title: 'Nouvel article',
      slug: '',
      excerpt: '',
      content: '',
      cover_image: '',
      status: 'draft',
    })
    renderPosts(state.posts)
  })

  document.querySelector('#posts-list')?.addEventListener('click', async (event) => {
    const card = event.target.closest('[data-post-id]')
    if (!card) return

    if (event.target.classList.contains('save-post')) {
      const payload = readPostCard(card)
      const postId = card.dataset.postId

      try {
        if (postId) {
          await api(`/api/admin/posts/${postId}`, { method: 'PUT', body: JSON.stringify(payload) })
        } else {
          await api('/api/admin/posts', { method: 'POST', body: JSON.stringify(payload) })
        }

        const { posts } = await api('/api/admin/posts')
        state.posts = posts
        renderPosts(state.posts)
        setFeedback('Article enregistré.')
      } catch (error) {
        setFeedback(error.message, true)
      }
    }

    if (event.target.classList.contains('remove-post')) {
      try {
        await api(`/api/admin/posts/${card.dataset.postId}`, { method: 'DELETE' })
        state.posts = state.posts.filter((post) => String(post.id) !== card.dataset.postId)
        renderPosts(state.posts)
        setFeedback('Article supprimé.')
      } catch (error) {
        setFeedback(error.message, true)
      }
    }
  })

  document.querySelector('#posts-list')?.addEventListener('change', async (event) => {
    if (!event.target.classList.contains('post-asset-upload')) return
    const file = event.target.files?.[0]
    const input = event.target.closest('[data-post-id]')?.querySelector('[data-post-field="coverImage"]')
    if (!file || !input) return

    try {
      const { path } = await uploadAsset(file)
      input.value = path
      updateCardMediaPreview(event.target.closest('[data-post-id]'), path)
      setFeedback('Image de l’article envoyée. Pensez à enregistrer l’article.')
    } catch (error) {
      setFeedback(error.message, true)
    }
  })
}

function bindQuoteActions() {
  document.querySelector('#quotes-list')?.addEventListener('change', async (event) => {
    if (!event.target.classList.contains('quote-status-select')) return
    const quoteId = event.target.closest('[data-quote-id]').dataset.quoteId

    try {
      await api(`/api/admin/quotes/${quoteId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: event.target.value }),
      })
      setFeedback('Statut du devis mis à jour.')
    } catch (error) {
      setFeedback(error.message, true)
    }
  })
}

function bindLogout() {
  document.querySelector('#logout-admin')?.addEventListener('click', async () => {
    await api('/api/auth/logout', { method: 'POST' })
    state.user = null
    renderAdmin()
  })
}

async function renderAdmin() {
  const isLoggedIn = await ensureSession()

  if (!isLoggedIn) {
    adminApp.innerHTML = loginTemplate()
    bindLogin()
    return
  }

  await loadDashboardData()
  adminApp.innerHTML = dashboardTemplate()
  fillSettingsFields(state.content)
  renderRepeatSections(state.content)
  renderPosts(state.posts)
  renderQuotes(state.quotes)
  bindAdminTabs()
  bindSettingsActions()
  bindRepeatActions()
  bindPostActions()
  bindQuoteActions()
  bindLogout()
}

renderAdmin()
