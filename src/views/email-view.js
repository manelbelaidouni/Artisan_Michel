export function quoteEmailTemplate(quote) {
  return {
    subject: `Nouvelle demande de devis - ${quote.service}`,
    text: [
      `Nom : ${quote.last_name}`,
      `Prénom : ${quote.first_name}`,
      `Email : ${quote.email}`,
      `Téléphone : ${quote.phone}`,
      `Prestation : ${quote.service}`,
      `Adresse : ${quote.address}`,
      '',
      'Message :',
      quote.message || 'Aucun message complémentaire.',
    ].join('\n'),
  }
}
