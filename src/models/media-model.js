import logoImage from '../images/Logo.jpeg'
import heroVideo from '../images/Video_background.mp4'
import couvertureImage from '../images/Couverture.jpeg'
import maconnerieImage from '../images/Maçonnerie.jpeg'
import peintureInterieureImage from '../images/Peinture_interieure.jpeg'
import peintureExterieureImage from '../images/Peinture_exterieure.jpeg'
import heroPeintureImage from '../images/hero_peinture.jpeg'
import peintureInterieurePageImage from '../images/peinture interieure.jpeg'
import peintureExterieurePageImage from '../images/peinture exterieure.jpeg'
import detectionFuiteImage from '../images/detection_de_fuite.png'
import etancheiteImage from '../images/etancheite.png'
import fenetreToitImage from '../images/fenetre_de_toit.png'
import isolationToitureImage from '../images/isoltion_de_toiture.png'
import nettoyageDemoussageImage from '../images/nettoyage_et_demoussage.jpeg'
import poseToitureNeuveImage from '../images/pose_de_toiture_neuve.png'
import zinguerieImage from '../images/zingeurie.png'
import chooseIcon1 from '../images/icone_1.png'
import chooseIcon2 from '../images/icone_2.png'
import chooseIcon3 from '../images/icone_3.png'
import chooseIcon4 from '../images/icone_4.png'

const sortByNumericSuffix = (pattern) => ([pathA], [pathB]) =>
  pathA.localeCompare(pathB, 'fr', { numeric: true })

const buildMediaList = (entries, altFactory) =>
  Object.entries(entries)
    .sort(sortByNumericSuffix())
    .map(([, src], index) => ({
      src,
      alt: altFactory(index),
    }))

export const galleryPhotos = Object.entries(
  import.meta.glob('../images/photo*.jpeg', { eager: true, import: 'default' }),
)
  .sort(([pathA], [pathB]) => {
    const a = Number(pathA.match(/photo(\d+)\.jpeg$/)?.[1] ?? 0)
    const b = Number(pathB.match(/photo(\d+)\.jpeg$/)?.[1] ?? 0)
    return a - b
  })
  .map(([, src], index) => ({
    src,
    alt: `Photo chantier ${index + 1}`,
  }))

export const partnerLogos = Object.entries(
  import.meta.glob('../images/partenaires*.*', { eager: true, import: 'default' }),
)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, 'fr'))
  .map(([path, src], index) => {
    const filename = path.split('/').pop() ?? `partenaire-${index + 1}`
    const label = filename
      .replace(/\.[^.]+$/, '')
      .replace(/^partenaires[-_\s]*/i, '')
      .replace(/[-_]+/g, ' ')
      .trim()

    return {
      src,
      alt: label ? `Partenaire ${label}` : `Partenaire ${index + 1}`,
    }
  })

export const maconnerieExterneAvant = buildMediaList(
  import.meta.glob('../images/maçonnerie_externe_avant*.*', { eager: true, import: 'default' }),
  (index) => `Maçonnerie extérieure avant ${index + 1}`,
)

export const maconnerieExterneApres = buildMediaList(
  import.meta.glob('../images/maçonnerie_externe_apres*.*', { eager: true, import: 'default' }),
  (index) => `Maçonnerie extérieure après ${index + 1}`,
)

export const maconnerieInterneAvant = buildMediaList(
  import.meta.glob('../images/maçonnerie_interne_avant*.mp4', { eager: true, import: 'default' }),
  (index) => `Maçonnerie intérieure avant ${index + 1}`,
)

export const maconnerieInterneApres = buildMediaList(
  import.meta.glob('../images/maçonnerie_interne_apres*.mp4', { eager: true, import: 'default' }),
  (index) => `Maçonnerie intérieure après ${index + 1}`,
)

export const heroImages = Object.entries(
  import.meta.glob('../images/hero*.*', { eager: true, import: 'default' }),
).map(([, src]) => src)

export {
  chooseIcon1,
  chooseIcon2,
  chooseIcon3,
  chooseIcon4,
  couvertureImage,
  detectionFuiteImage,
  etancheiteImage,
  fenetreToitImage,
  heroPeintureImage,
  heroVideo,
  isolationToitureImage,
  logoImage,
  maconnerieImage,
  nettoyageDemoussageImage,
  peintureExterieureImage,
  peintureExterieurePageImage,
  peintureInterieureImage,
  peintureInterieurePageImage,
  poseToitureNeuveImage,
  zinguerieImage,
}


