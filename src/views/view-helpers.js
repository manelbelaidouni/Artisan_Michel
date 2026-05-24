

export function icon(type) {
  const icons = {
    years:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v6l4 2" /><circle cx="12" cy="12" r="9" /></svg>',
    speed:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13a8 8 0 1 1 16 0" /><path d="M12 13l4-4" /><path d="M6 18h12" /></svg>',
    services:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7" height="7" rx="2" /><rect x="14" y="4" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></svg>',
    shield:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 5 3.5 8.5 7 10 3.5-1.5 7-5 7-10V6l-7-3Z" /><path d="m9.5 12 1.8 1.8 3.7-4.3" /></svg>',
    availability:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v5l3 2" /><circle cx="12" cy="12" r="9" /><path d="M3 12h2" /><path d="M19 12h2" /></svg>',
    estimate:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10a2 2 0 0 1 2 2v12l-4-2-4 2-4-2-4 2V6a2 2 0 0 1 2-2h2" /><path d="M8 9h8" /><path d="M8 13h5" /></svg>',
    phone:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4Z" /></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></svg>',
    star:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.8 2.55 5.17 5.71.83-4.13 4.03.98 5.69L12 16.82 6.89 19.52l.98-5.69-4.13-4.03 5.71-.83L12 3.8Z" /></svg>',
  }

  return icons[type]
}

export function safeText(value, fallback = '') {
  if (value === undefined || value === null || value === 'undefined') return fallback
  return value
}

export function hasVisibleContent(value) {
  if (!value || typeof value !== 'object') return Boolean(value)
  return Object.values(value).some((entry) => entry !== undefined && entry !== null && String(entry).trim() !== '')
}

export function safeList(value) {
  return Array.isArray(value) ? value.filter(hasVisibleContent) : []
}

export function textToList(value) {
  if (!value) return []
  if (Array.isArray(value)) return value
  return String(value)
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
}

export function editableList(list, fallbackList) {
  const source = safeList(list).length ? safeList(list) : fallbackList

  return source.map((item, index) => {
    const fallback = fallbackList[index] || {}
    const merged = {
      ...fallback,
      ...item,
      bullets: textToList(item.bulletsText).length ? textToList(item.bulletsText) : textToList(item.bullets || fallback.bullets),
    }

    if (!item.image) merged.image = fallback.image
    if (!item.secondaryImage) merged.secondaryImage = fallback.secondaryImage

    return merged
  })
}

export function articleBodyMarkup(article) {
  if (safeList(article.sections).length) {
    return safeList(article.sections)
      .map(
        (section) => `
          <section>
            <h2>${safeText(section.heading, 'Conseil')}</h2>
            <p>${safeText(section.text)}</p>
          </section>
        `,
      )
      .join('')
  }

  return safeText(article.content)
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, '<br />')}</p>`)
    .join('')
}
