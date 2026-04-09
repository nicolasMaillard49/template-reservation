<script setup lang="ts">
import { config, services } from '~/config'

// Génère les horaires au format JSON-LD (schema.org openingHoursSpecification)
const jours: Record<string, string> = {
  lundi:    'Monday',
  mardi:    'Tuesday',
  mercredi: 'Wednesday',
  jeudi:    'Thursday',
  vendredi: 'Friday',
  samedi:   'Saturday',
  dimanche: 'Sunday',
}

function parseHeure(h: string): string {
  // "9h" → "09:00", "19h" → "19:00"
  const n = parseInt(h.replace('h', ''))
  return `${String(n).padStart(2, '0')}:00`
}

const openingHours = Object.entries(config.horaires)
  .filter(([, h]) => h !== 'fermé')
  .map(([jour, horaire]) => {
    const [debut, fin] = horaire.split('-')
    return {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${jours[jour]}`,
      opens: parseHeure(debut),
      closes: parseHeure(fin),
    }
  })

const priceRange = (() => {
  const prices = services.map((s) => s.prix)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  return `${min}€ – ${max}€`
})()

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': config.businessType,
  name: config.nom,
  description: config.description,
  url: config.siteUrl,
  telephone: config.telephone,
  email: config.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: config.adresse,
    addressLocality: config.ville,
    postalCode: config.codePostal,
    addressCountry: 'FR',
  },
  openingHoursSpecification: openingHours,
  priceRange,
  hasMap: `https://www.google.com/maps/search/?q=${encodeURIComponent(config.adresse)}`,
  sameAs: [
    config.instagram,
    config.facebook,
  ].filter(Boolean),
}
</script>

<template>
  <!-- JSON-LD SEO -->
  <Head>
    <Script
      type="application/ld+json"
      :children="JSON.stringify(jsonLd)"
    />
  </Head>
</template>
