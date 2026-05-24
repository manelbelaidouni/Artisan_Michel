

export function legalPageMarkup(content) {
  return `
    <section class="section legal-page reveal is-visible">
      <div class="section-heading reveal reveal-down">
        <p class="eyebrow">Mentions légales</p>
        <h1>Informations légales du site</h1>
      </div>
      <div class="legal-grid">
        <article class="info-card reveal reveal-left">
          <h2>Éditeur du site</h2>
          <p>Site édité pour ${content.site.name}.</p>
          <p>Email : <a href="mailto:${content.site.email}">${content.site.email}</a></p>
          <p>Téléphone : <a href="tel:${content.site.phone.replace(/\s+/g, '')}">${content.site.phone}</a></p>
          <p>Adresse communiquée : 28 Rue de l'Église, Deuil-la-Barre.</p>
        </article>
        <article class="info-card reveal reveal-right">
          <h2>Hébergement</h2>
          <p>Le site est destiné à être hébergé chez Hostinger.</p>
          <p>Les informations exactes de l’hébergeur devront être complétées après la mise en ligne définitive.</p>
        </article>
        <article class="info-card reveal reveal-left">
          <h2>Données personnelles</h2>
          <p>Les formulaires collectent uniquement les informations nécessaires pour répondre aux demandes : nom, email, téléphone, adresse de chantier éventuelle et message.</p>
          <p>Les données ne sont pas revendues. Elles servent uniquement au traitement des demandes reçues.</p>
        </article>
        <article class="info-card reveal reveal-right">
          <h2>Propriété intellectuelle</h2>
          <p>Les textes, visuels, logos, éléments graphiques et contenus du site ne peuvent pas être réutilisés sans autorisation.</p>
        </article>
        <article class="info-card reveal reveal-left">
          <h2>Responsabilité</h2>
          <p>Les informations du site sont fournies à titre indicatif. Un diagnostic sur place peut être nécessaire pour confirmer la nature exacte des travaux à réaliser.</p>
        </article>
      </div>
    </section>
  `
}
