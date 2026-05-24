import {
  heroPeintureImage,
  peintureExterieurePageImage,
  peintureInterieurePageImage,
} from '../models/media-model'

function galleryScrollByCard(direction) {
  const viewport = document.querySelector('.marquee-viewport')
  const card = document.querySelector('.marquee-card')
  if (!viewport || !card) return

  const track = document.querySelector('.marquee-track')
  const gap = track ? Number.parseFloat(window.getComputedStyle(track).gap || '16') : 16
  const amount = Math.round(card.getBoundingClientRect().width + gap)
  viewport.dataset.pauseUntil = String(Date.now() + 800)
  viewport.scrollBy({ left: amount * direction, behavior: 'smooth' })
}

function syncMarqueeLoop() {
  const viewport = document.querySelector('.marquee-viewport')
  const track = document.querySelector('.marquee-track')
  if (!viewport || !track) return

  const half = track.scrollWidth / 2
  if (viewport.scrollLeft >= half) {
    viewport.scrollLeft -= half
  } else if (viewport.scrollLeft <= 0) {
    viewport.scrollLeft += half
  }
}

function startAutoGallery() {
  const viewport = document.querySelector('.marquee-viewport')
  const track = document.querySelector('.marquee-track')
  if (!viewport) return

  if (track) {
    viewport.scrollLeft = track.scrollWidth / 4
  }

  let lastTime = 0
  const speed = 142
  let isPaused = false

  const pause = () => {
    isPaused = true
  }

  const resume = () => {
    isPaused = false
  }

  const tick = (timestamp) => {
    if (!lastTime) lastTime = timestamp
    const delta = timestamp - lastTime
    lastTime = timestamp
    const pauseUntil = Number(viewport.dataset.pauseUntil || 0)
    if (!isPaused && Date.now() > pauseUntil) {
      viewport.scrollLeft += (speed * delta) / 1000
      syncMarqueeLoop()
    }
    window.requestAnimationFrame(tick)
  }

  viewport.addEventListener('mouseenter', pause)
  viewport.addEventListener('mouseleave', resume)
  viewport.addEventListener('focusin', pause)
  viewport.addEventListener('focusout', resume)
  viewport.addEventListener('touchstart', pause, { passive: true })
  viewport.addEventListener('touchend', resume, { passive: true })
  viewport.addEventListener('touchcancel', resume, { passive: true })
  document.addEventListener('touchend', resume, { passive: true })
  document.addEventListener('touchcancel', resume, { passive: true })

  tick()
}

function startServiceRail() {
  const shell = document.querySelector('.service-spotlight-shell')
  if (!shell) return

  const track = document.querySelector('.service-spotlight-track')
  const card = document.querySelector('.service-spotlight-card')
  if (!track || !card) return

  if (!track.dataset.looped) {
    track.insertAdjacentHTML('beforeend', track.innerHTML)
    track.dataset.looped = 'true'
  }

  let lastTime = 0
  const speed = 118
  let isPaused = false

  shell.scrollLeft = track.scrollWidth / 4

  const pause = () => {
    isPaused = true
  }

  const resume = () => {
    isPaused = false
  }

  const syncLoop = () => {
    const half = track.scrollWidth / 2
    if (shell.scrollLeft >= half) {
      shell.scrollLeft -= half
    } else if (shell.scrollLeft <= 0) {
      shell.scrollLeft += half
    }
  }

  const scrollByCard = (direction) => {
    const gap = Number.parseFloat(window.getComputedStyle(track).gap || '16')
    const amount = Math.round(card.getBoundingClientRect().width + gap)
    shell.dataset.pauseUntil = String(Date.now() + 900)
    shell.scrollBy({ left: amount * direction, behavior: 'smooth' })
  }

  const tick = (timestamp) => {
    if (!lastTime) lastTime = timestamp
    const delta = timestamp - lastTime
    lastTime = timestamp

    const pauseUntil = Number(shell.dataset.pauseUntil || 0)
    if (!isPaused && Date.now() > pauseUntil) {
      shell.scrollLeft += (speed * delta) / 1000
      syncLoop()
    }

    window.requestAnimationFrame(tick)
  }

  document.querySelector('.service-spotlight-arrow-left')?.addEventListener('click', () => {
    scrollByCard(-1)
  })

  document.querySelector('.service-spotlight-arrow-right')?.addEventListener('click', () => {
    scrollByCard(1)
  })

  shell.addEventListener('mouseenter', pause)
  shell.addEventListener('mouseleave', resume)
  shell.addEventListener('focusin', pause)
  shell.addEventListener('focusout', resume)
  shell.addEventListener('touchstart', pause, { passive: true })
  shell.addEventListener('touchend', resume, { passive: true })
  shell.addEventListener('touchcancel', resume, { passive: true })
  document.addEventListener('touchend', resume, { passive: true })
  document.addEventListener('touchcancel', resume, { passive: true })

  window.requestAnimationFrame(tick)
}

function highlightBrandNames() {
  const brandName = 'Artisan Michel Rénovation'
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const value = node.nodeValue
      if (!value || !value.includes(brandName)) {
        return NodeFilter.FILTER_REJECT
      }

      const parent = node.parentElement
      if (!parent) {
        return NodeFilter.FILTER_REJECT
      }

      if (parent.closest('script, style, textarea, input, select, option, button, title')) {
        return NodeFilter.FILTER_REJECT
      }

      if (parent.closest('.brand-gradient-text')) {
        return NodeFilter.FILTER_REJECT
      }

      return NodeFilter.FILTER_ACCEPT
    },
  })

  const textNodes = []
  while (walker.nextNode()) {
    textNodes.push(walker.currentNode)
  }

  textNodes.forEach((node) => {
    const value = node.nodeValue
    if (!value) return

    const parts = value.split(brandName)
    if (parts.length < 2) return

    const fragment = document.createDocumentFragment()

    parts.forEach((part, index) => {
      if (part) {
        fragment.appendChild(document.createTextNode(part))
      }

      if (index < parts.length - 1) {
        const span = document.createElement('span')
        span.className = 'brand-gradient-text'
        span.textContent = brandName
        fragment.appendChild(span)
      }
    })

    node.parentNode?.replaceChild(fragment, node)
  })
}

export function setupInteractions() {
  if (document.body.dataset.page === 'couverture') {
    const couvertureTitle = document.querySelector('.coverage-hero-copy h1')
    if (couvertureTitle) {
      couvertureTitle.textContent = 'Travaux de couverture fiables et durables.'
    }
  }

  if (document.body.dataset.page === 'maconnerie') {
    const masonryTitle = document.querySelector('.masonry-hero .coverage-hero-copy h1')
    if (masonryTitle) {
      masonryTitle.innerHTML =
        '<span class="hero-line">Travaux de</span><span class="hero-line">ma&ccedil;onnerie soign&eacute;s</span>'
    }
  }

  if (document.body.dataset.page === 'peinture') {
    const heroMainImage = document.querySelector('.painting-hero .coverage-hero-media > img:not(.coverage-media-secondary)')
    const heroSecondaryImage = document.querySelector('.painting-hero .coverage-media-secondary')
    const exteriorImage = document.querySelector('.painting-hero + .coverage-section .coverage-media img')
    const interiorImage = document.querySelector('.coverage-section.is-reversed .coverage-media img')
    const exteriorCopy = document.querySelector('.painting-hero + .coverage-section .coverage-copy')
    const interiorCopy = document.querySelector('.coverage-split.is-reversed .coverage-copy')

    if (heroMainImage) {
      heroMainImage.src = heroPeintureImage
      heroMainImage.alt = 'Travaux de peinture'
    }

    if (heroSecondaryImage) {
      heroSecondaryImage.src = peintureInterieurePageImage
      heroSecondaryImage.alt = 'Travaux de peinture intérieure'
    }

    if (exteriorImage) {
      exteriorImage.src = peintureExterieurePageImage
      exteriorImage.alt = 'Peinture extérieure'
    }

    if (interiorImage) {
      interiorImage.src = peintureInterieurePageImage
      interiorImage.alt = 'Peinture intérieure'
    }

    if (exteriorCopy && !exteriorCopy.querySelector('.coverage-text-stack')) {
      const stack = document.createElement('div')
      stack.className = 'coverage-text-stack'
      stack.innerHTML = `
        <div class="coverage-text-block">
          <h3>Peinture des façades</h3>
          <p>Nous réalisons les travaux de peinture extérieure sur façades pour raviver l’aspect du bâti, protéger les surfaces et retrouver une finition plus propre et plus homogène.</p>
        </div>
        <div class="coverage-text-block">
          <h3>Boiseries et dessous de toit</h3>
          <p>Portes, volets, boiseries et dessous de toit demandent une préparation sérieuse avant mise en peinture afin d’assurer une meilleure tenue dans le temps face aux intempéries.</p>
        </div>
        <div class="coverage-text-block">
          <h3>Préparation des supports</h3>
          <p>Avant d’appliquer la peinture, nous traitons les défauts visibles, nettoyons les zones à reprendre et préparons le support pour obtenir un résultat durable et soigné.</p>
        </div>
      `
      exteriorCopy.querySelector('.coverage-list')?.before(stack)
    }

    if (interiorCopy && !interiorCopy.querySelector('.coverage-text-stack')) {
      const stack = document.createElement('div')
      stack.className = 'coverage-text-stack'
      stack.innerHTML = `
        <div class="coverage-text-block">
          <h3>Peinture des murs</h3>
          <p>Nous réalisons les travaux de peinture murale en intérieur pour rafraîchir les pièces, harmoniser les volumes et retrouver un rendu propre, lumineux et agréable au quotidien.</p>
        </div>
        <div class="coverage-text-block">
          <h3>Peinture des plafonds</h3>
          <p>Les plafonds demandent de la régularité, une bonne préparation et une application soignée pour obtenir une finition nette sans casser l’équilibre visuel de la pièce.</p>
        </div>
        <div class="coverage-text-block">
          <h3>Préparation des supports</h3>
          <p>Quand les murs ou les plafonds présentent des défauts, nous assurons les reprises nécessaires avant peinture afin de garantir un rendu final plus propre et plus durable.</p>
        </div>
      `
      interiorCopy.querySelector('.coverage-list')?.before(stack)
    }
  }

  const introTitle = document.querySelector('.intro-section .section-heading h2')
  if (introTitle) {
    introTitle.textContent = "Artisan - Île-de-France"
  }

  const introLead = document.querySelector('.intro-lead')
  if (introLead) {
    introLead.textContent = 'Vous recherchez un artisan professionnel, sérieux et réactif pour vos travaux de rénovation ?'
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.16 },
  )

  document.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => observer.observe(element))

  const menuButton = document.querySelector('.menu-toggle')
  const nav = document.querySelector('.site-nav')

  menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true'
    menuButton.setAttribute('aria-expanded', String(!expanded))
    nav?.classList.toggle('is-open')
  })

  const quoteModal = document.querySelector('[data-quote-modal]')
  const openQuoteModal = () => {
    if (!quoteModal) return
    quoteModal.classList.add('is-open')
    quoteModal.setAttribute('aria-hidden', 'false')
    document.body.classList.add('has-modal-open')
  }
  const closeQuoteModal = () => {
    if (!quoteModal) return
    quoteModal.classList.remove('is-open')
    quoteModal.setAttribute('aria-hidden', 'true')
    document.body.classList.remove('has-modal-open')
  }

  document.querySelectorAll('[data-open-quote]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault()
      openQuoteModal()
    })
  })

  document.querySelectorAll('[data-close-quote]').forEach((trigger) => {
    trigger.addEventListener('click', closeQuoteModal)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeQuoteModal()
  })

  document.querySelectorAll('.nav-group').forEach((group) => {
    group.addEventListener('click', (event) => {
      if (window.innerWidth > 960) return
      if (event.target.closest('.nav-dropdown a')) return
      event.preventDefault()
      group.classList.toggle('mobile-open')
    })
  })

  document.querySelectorAll('.nav-group').forEach((group) => {
    const mainLink = group.querySelector('.nav-link[href="/peinture.html"]')
    if (!mainLink) return

    group.classList.remove('nav-group')
    group.classList.add('nav-link-shell')
    group.querySelector('.nav-dropdown')?.remove()
  })

  document.querySelectorAll('.stat-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect()
      const offsetX = event.clientX - rect.left
      const offsetY = event.clientY - rect.top
      const rotateY = ((offsetX / rect.width) - 0.5) * 14
      const rotateX = (((offsetY / rect.height) - 0.5) * -1) * 12

      card.style.setProperty('--rotate-x', `${rotateX.toFixed(2)}deg`)
      card.style.setProperty('--rotate-y', `${rotateY.toFixed(2)}deg`)
      card.style.setProperty('--glow-x', `${((offsetX / rect.width) * 100).toFixed(2)}%`)
      card.style.setProperty('--glow-y', `${((offsetY / rect.height) * 100).toFixed(2)}%`)
    })

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rotate-x', '0deg')
      card.style.setProperty('--rotate-y', '0deg')
      card.style.setProperty('--glow-x', '50%')
      card.style.setProperty('--glow-y', '50%')
    })
  })

  document.querySelectorAll('.trust-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect()
      const offsetX = event.clientX - rect.left
      const offsetY = event.clientY - rect.top
      const rotateY = ((offsetX / rect.width) - 0.5) * 12
      const rotateX = (((offsetY / rect.height) - 0.5) * -1) * 10

      card.style.setProperty('--rotate-x', `${rotateX.toFixed(2)}deg`)
      card.style.setProperty('--rotate-y', `${rotateY.toFixed(2)}deg`)
      card.style.setProperty('--glow-x', `${((offsetX / rect.width) * 100).toFixed(2)}%`)
      card.style.setProperty('--glow-y', `${((offsetY / rect.height) * 100).toFixed(2)}%`)
    })

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rotate-x', '0deg')
      card.style.setProperty('--rotate-y', '0deg')
      card.style.setProperty('--glow-x', '50%')
      card.style.setProperty('--glow-y', '50%')
    })
  })

  document.querySelectorAll('.intro-bg-shape').forEach((shape, index) => {
    const amplitudeX = Number(shape.dataset.ampX || 24 + index * 8)
    const amplitudeY = Number(shape.dataset.ampY || 18 + index * 6)
    const speedX = 0.00028 + index * 0.00004
    const speedY = 0.00018 + index * 0.00003
    const phaseX = Math.random() * Math.PI * 2
    const phaseY = Math.random() * Math.PI * 2

    shape._motion = { amplitudeX, amplitudeY, speedX, speedY, phaseX, phaseY }
    shape.dataset.hovered = 'false'

    shape.addEventListener('pointermove', (event) => {
      const rect = shape.getBoundingClientRect()
      const offsetX = event.clientX - rect.left
      const offsetY = event.clientY - rect.top
      const moveX = ((offsetX / rect.width) - 0.5) * 70
      const moveY = ((offsetY / rect.height) - 0.5) * 70

      shape.style.setProperty('--hover-x', `${moveX.toFixed(2)}px`)
      shape.style.setProperty('--hover-y', `${moveY.toFixed(2)}px`)
      shape.classList.add('is-hovered')
      shape.dataset.hovered = 'true'
    })

    shape.addEventListener('pointerleave', () => {
      shape.style.setProperty('--hover-x', '0px')
      shape.style.setProperty('--hover-y', '0px')
      shape.classList.remove('is-hovered')
      shape.dataset.hovered = 'false'
    })
  })

  const animateIntroShapes = (timestamp) => {
    document.querySelectorAll('.intro-bg-shape').forEach((shape) => {
      const motion = shape._motion
      if (!motion || shape.dataset.hovered === 'true') return

      const autoX = Math.sin(timestamp * motion.speedX + motion.phaseX) * motion.amplitudeX
      const autoY = Math.cos(timestamp * motion.speedY + motion.phaseY) * motion.amplitudeY

      shape.style.setProperty('--auto-x', `${autoX.toFixed(2)}px`)
      shape.style.setProperty('--auto-y', `${autoY.toFixed(2)}px`)
    })

    window.requestAnimationFrame(animateIntroShapes)
  }

  window.requestAnimationFrame(animateIntroShapes)

  document.querySelector('.marquee-arrow-left')?.addEventListener('click', () => {
    galleryScrollByCard(-1)
  })

  document.querySelector('.marquee-arrow-right')?.addEventListener('click', () => {
    galleryScrollByCard(1)
  })

  document.querySelectorAll('[data-compare]').forEach((compare) => {
    const range = compare.querySelector('.masonry-compare-range')
    if (!range) return

    const updateCompare = () => {
      compare.style.setProperty('--position', `${range.value}%`)
    }

    range.addEventListener('input', updateCompare)
    updateCompare()
  })

  document.querySelectorAll('[data-quote-form]').forEach((quoteForm) =>
    quoteForm.addEventListener('submit', async (event) => {
      event.preventDefault()

      const form = event.currentTarget
      const formData = new FormData(form)
      const values = Object.fromEntries(formData.entries())
      const submitButton = form.querySelector('button[type="submit"]')

      if (submitButton) {
        submitButton.disabled = true
        submitButton.textContent = 'Envoi en cours...'
      }

      try {
        const response = await fetch('/api/quotes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })

        if (!response.ok) {
          const data = await response.json().catch(() => ({}))
          throw new Error(data.message || 'Impossible d’envoyer votre demande de devis pour le moment.')
        }

        form.reset()
        closeQuoteModal()
        window.alert('Votre demande de devis a bien été envoyée.')
      } catch (error) {
        window.alert(error.message)
      } finally {
        if (submitButton) {
          submitButton.disabled = false
          submitButton.textContent = 'Envoyer la demande'
        }
      }
    }),
  )

  document.querySelectorAll('[data-contact-form]').forEach((contactForm) =>
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault()

      const form = event.currentTarget
      const formData = new FormData(form)
      const values = Object.fromEntries(formData.entries())
      const submitButton = form.querySelector('button[type="submit"]')

      if (submitButton) {
        submitButton.disabled = true
        submitButton.textContent = 'Envoi en cours...'
      }

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })

        if (!response.ok) {
          const data = await response.json().catch(() => ({}))
          throw new Error(data.message || 'Impossible d’envoyer votre message pour le moment.')
        }

        form.reset()
        window.alert('Votre message a bien été envoyé.')
      } catch (error) {
        window.alert(error.message)
      } finally {
        if (submitButton) {
          submitButton.disabled = false
          submitButton.textContent = 'Envoyer le message'
        }
      }
    }),
  )

  highlightBrandNames()
  startServiceRail()
  startAutoGallery()
}

