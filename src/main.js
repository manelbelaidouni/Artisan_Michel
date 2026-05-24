import './style.css'
import { loadContent } from './models/content-model'
import { renderSite } from './views/site-view'

loadContent()
  .then(renderSite)
  .catch((error) => {
    document.querySelector('#app').innerHTML = `
      <main class="error-state">
        <h1>Le site n'a pas pu charger son contenu.</h1>
        <p>${error.message}</p>
      </main>
    `
  })
