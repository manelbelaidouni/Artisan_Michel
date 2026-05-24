import {
  chooseIcon1,
  chooseIcon2,
  chooseIcon3,
  chooseIcon4,
  couvertureImage,
  maconnerieImage,
  peintureExterieureImage,
  peintureInterieureImage,
} from './media-model.js'

export const STORAGE_KEY = 'artisan-michel-content'

function isValidContent(content) {
  return Boolean(
    content &&
      content.site?.name &&
      content.site?.email &&
      content.site?.phone &&
      content.site?.tagline &&
      content.hero?.title &&
      content.hero?.description &&
      content.intro?.title &&
      content.intro?.descriptionStart &&
      Array.isArray(content.services) &&
      content.services.length > 0 &&
      Array.isArray(content.stats) &&
      content.stats.length > 0 &&
      Array.isArray(content.trustPoints) &&
      content.trustPoints.length > 0 &&
      Array.isArray(content.projects),
  )
}

const WINDOWS_1252_BYTES = new Map([
  ['€', 0x80],
  ['‚', 0x82],
  ['ƒ', 0x83],
  ['„', 0x84],
  ['…', 0x85],
  ['†', 0x86],
  ['‡', 0x87],
  ['ˆ', 0x88],
  ['‰', 0x89],
  ['Š', 0x8a],
  ['‹', 0x8b],
  ['Œ', 0x8c],
  ['Ž', 0x8e],
  ['‘', 0x91],
  ['’', 0x92],
  ['“', 0x93],
  ['”', 0x94],
  ['•', 0x95],
  ['–', 0x96],
  ['—', 0x97],
  ['˜', 0x98],
  ['™', 0x99],
  ['š', 0x9a],
  ['›', 0x9b],
  ['œ', 0x9c],
  ['ž', 0x9e],
  ['Ÿ', 0x9f],
])

function hasMojibake(value) {
  return /ï»¿|Ã[\u0080-\u00bf]|Â[\u0080-\u00bf\s©®]|â[€„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/u.test(value)
}

function windows1252Bytes(value) {
  return new Uint8Array(
    [...value].map((character) => WINDOWS_1252_BYTES.get(character) ?? character.codePointAt(0) ?? 0),
  )
}

function decodeMojibake(value) {
  let decoded = value.replace(/^\uFEFF/, '')

  for (let index = 0; index < 3 && hasMojibake(decoded); index += 1) {
    decoded = new TextDecoder('utf-8').decode(windows1252Bytes(decoded))
  }

  return decoded
}

function normalizeTextContent(value) {
  if (typeof value === 'string') {
    return hasMojibake(value) ? decodeMojibake(value) : value
  }

  if (Array.isArray(value)) {
    return value.map(normalizeTextContent)
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, normalizeTextContent(entry)]))
  }

  return value
}

async function fetchJsonWithTimeout(url, timeout = 5000) {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) return null
    return response.json()
  } finally {
    window.clearTimeout(timeoutId)
  }
}

export async function loadContent() {
  window.localStorage.removeItem(STORAGE_KEY)

  try {
    const settingsData = await fetchJsonWithTimeout('/api/settings')
    if (settingsData) {
      const content = normalizeTextContent(settingsData.content)
      if (!isValidContent(content)) {
        throw new Error('Contenu API incomplet.')
      }

      const postsData = await fetchJsonWithTimeout('/api/public/posts')
      if (!postsData) {
        return content
      }

      const { posts } = postsData
      if (!posts.length) {
        return content
      }

      return normalizeTextContent({
        ...content,
        blog: posts.map((post) => ({
          title: post.title,
          slug: post.slug,
          date: post.published_at
            ? new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(new Date(post.published_at))
            : 'Bientôt',
          readingTime: `${Math.max(1, Math.round((post.content?.split(/\s+/).length || 160) / 180))} min`,
          excerpt: post.excerpt || '',
          content: post.content || '',
          coverImage: post.cover_image || '',
        })),
      })
    }
  } catch (error) {
    console.warn('Lecture API impossible, retour au contenu statique.', error)
  }

  const response = await fetch('/site-content.json')
  if (!response.ok) throw new Error('Le contenu du site est introuvable.')
  const content = await response.json()
  if (!isValidContent(content)) {
    throw new Error('Le contenu du site est incomplet.')
  }
  return normalizeTextContent(content)
}

export const pageContent = {
  home: { title: 'Accueil', hero: true },
  about: {
    title: 'À propos',
    eyebrow: 'Entreprise artisanale',
    heading: 'Une présence sérieuse sur le terrain, avec une image plus premium en ligne.',
    description:
      'Artisan Michel Rénovation accompagne les chantiers de couverture, maçonnerie, peinture et travaux de rénovation avec un objectif simple : un résultat propre, rassurant et durable.',
  },
  faq: {
    title: 'FAQ',
    eyebrow: 'Questions fréquentes',
    heading: 'Les réponses les plus utiles avant de demander un devis.',
    description:
      "Délais, zone d'intervention, type de travaux, premières informations à fournir : cette page aide le visiteur à se projeter rapidement.",
  },
  blog: {
    title: 'Blog',
    eyebrow: 'Conseils rénovation',
    heading: 'Des conseils clairs pour mieux comprendre vos travaux avant de demander un devis.',
    description:
      'Couverture, peinture, maçonnerie et entretien : des articles simples pour repérer les priorités, éviter les mauvaises surprises et préparer votre chantier en Île-de-France.',
  },
  maconnerie: {
    title: 'Maçonnerie',
    eyebrow: 'Savoir-faire',
    heading: 'Murets, reprises, seuils, façades et travaux de maçonnerie soignés.',
    description:
      'Une page dédiée à la maçonnerie permet de présenter clairement les interventions, les visuels de chantier et les points de confiance.',
  },
  couverture: {
    title: 'Couverture',
    eyebrow: 'Protection & toiture',
    heading: 'Entretien, réparation et rénovation pour protéger durablement votre habitat.',
    description:
      'Cette page met en avant les urgences fuite, les reprises de toiture et les interventions qui demandent réactivité et clarté.',
  },
  peinture: {
    title: 'Peinture',
    eyebrow: 'Intérieur & extérieur',
    heading: 'Une page unique pour présenter la peinture intérieure comme extérieure.',
    description:
      'Le parcours dirige vers une seule page peinture afin de regrouper les prestations, les visuels et les finitions dans une présentation cohérente.',
  },
  'mentions-legales': {
    title: 'Mentions légales',
    eyebrow: 'Informations légales',
    heading: 'Les informations essentielles du site et de l’entreprise, présentées clairement.',
    description:
      "Cette page regroupe l'identité de l'entreprise, l'hébergement du site et les informations utiles liées à l'édition du contenu.",
  },
}

export const serviceShowcase = [
  {
    key: 'Couverture',
    href: '/couverture.html',
    media: couvertureImage,
    alt: 'Travaux de couverture',
  },
  {
    key: 'Maçonnerie',
    href: '/maconnerie.html',
    media: maconnerieImage,
    alt: 'Travaux de maçonnerie',
  },
  {
    key: 'Peinture intérieure',
    href: '/peinture.html',
    media: peintureInterieureImage,
    alt: 'Peinture intérieure',
  },
  {
    key: 'Peinture extérieure',
    href: '/peinture.html',
    media: peintureExterieureImage,
    alt: 'Peinture extérieure',
  },
]

export const chooseUsItems = [
  {
    title: 'Expertise complète et polyvalente',
    text: 'Une seule entreprise pour coordonner couverture, maçonnerie, peinture et finitions extérieures sans multiplier les interlocuteurs.',
    image: chooseIcon1,
  },
  {
    title: 'Réactivité et intervention rapide',
    text: 'Premier échange rapide, lecture claire du besoin et organisation directe pour les urgences comme pour les chantiers programmés.',
    image: chooseIcon2,
  },
  {
    title: 'Travail soigné et matériaux de qualité',
    text: 'Chaque intervention vise un rendu propre, durable et rassurant, avec une attention particulière portée aux finitions et à la tenue dans le temps.',
    image: chooseIcon3,
  },
  {
    title: 'Transparence des prix',
    text: 'Le devis reste lisible, expliqué simplement et pensé pour aider le client à comprendre ce qui est fait, pourquoi et à quel coût.',
    image: chooseIcon4,
  },
]

export const faqItems = [
  {
    question: 'Est-ce que le devis est gratuit ?',
    answer: 'Oui, le premier échange et le devis sont gratuits selon la nature du chantier.',
  },
  {
    question: 'Peut-on envoyer des photos avant la visite ?',
    answer: 'Oui, c’est même conseillé pour obtenir un premier retour plus rapide.',
  },
  {
    question: 'Travaillez-vous sur plusieurs types de prestations ?',
    answer: 'Oui, couverture, maçonnerie, peinture intérieure et extérieure, ainsi que différents travaux de rénovation.',
  },
  {
    question: 'Dans quelle zone intervenez-vous ?',
    answer: "Artisan Michel Rénovation intervient à Deuil-la-Barre et plus largement dans toute l’Île-de-France selon la nature du chantier.",
  },
  {
    question: 'Peut-on demander une intervention urgente ?',
    answer: 'Oui, selon la situation et la disponibilité, un premier retour rapide peut être organisé pour les demandes urgentes.',
  },
  {
    question: 'Quels types de travaux réalisez-vous ?',
    answer: 'Nous intervenons sur la couverture, la maçonnerie, la peinture intérieure et extérieure, ainsi que sur différents travaux de rénovation complémentaires.',
  },
  {
    question: 'Faut-il préparer quelque chose avant votre venue ?',
    answer: "Le plus utile est de rassembler quelques informations sur le besoin et, si possible, d'envoyer des photos pour faciliter le premier échange.",
  },
  {
    question: 'Peut-on demander un simple avis avant de lancer les travaux ?',
    answer: 'Oui, un premier échange permet déjà de mieux comprendre la situation, de vérifier la faisabilité et d’orienter la suite du projet.',
  },
  {
    question: 'Travaillez-vous aussi pour des petits chantiers ?',
    answer: 'Oui, certains chantiers concernent des reprises ciblées, des réparations ponctuelles ou des finitions à remettre en état.',
  },
  {
    question: 'Comment se passe le premier contact ?',
    answer: 'Après votre appel ou votre demande de devis, nous revenons vers vous pour préciser le besoin, vérifier les éléments utiles et proposer la suite la plus adaptée.',
  },
  {
    question: 'Le chantier est-il protégé pendant les travaux ?',
    answer: 'Oui, selon le type de prestation, les zones de travail sont préparées et protégées afin de garder un chantier aussi propre et maîtrisé que possible.',
  },
]
