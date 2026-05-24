import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
      '/uploads': 'http://localhost:8000',
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        admin: 'admin.html',
        about: 'a-propos.html',
        faq: 'faq.html',
        maconnerie: 'maconnerie.html',
        couverture: 'couverture.html',
        peinture: 'peinture.html',
        blog: 'blog.html',
        blogRepererFuiteToiture: 'blog-reperer-fuite-toiture.html',
        blogRenoverOuReparerToiture: 'blog-renover-ou-reparer-toiture.html',
        blogNettoyageDemoussageToiture: 'blog-nettoyage-demoussage-toiture.html',
        blogPreparerFacadePeintureExterieure: 'blog-preparer-facade-peinture-exterieure.html',
        blogPeintureInterieureMursPlafonds: 'blog-peinture-interieure-murs-plafonds.html',
        blogMaconnerieExterieureFissuresMurets: 'blog-maconnerie-exterieure-fissures-murets.html',
        blogPreparerDemandeDevisRenovation: 'blog-preparer-demande-devis-renovation.html',
        blogInterventionIleDeFrancePremierEchange: 'blog-intervention-ile-de-france-premier-echange.html',
        mentionsLegales: 'mentions-legales.html',
        contact: 'contact.html',
      },
    },
  },
})
