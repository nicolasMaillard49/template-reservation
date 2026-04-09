<script setup lang="ts">
import { config } from '~/config'
import { useScrollAnimation } from '~/composables/useScrollAnimation'

// SEO Meta
useSeoMeta({
  title: `${config.nom} — ${config.metier} à ${config.ville} | Réservation en ligne`,
  description: config.description,
  ogTitle: `${config.nom} — Réservation en ligne`,
  ogDescription: config.description,
  ogType: 'website',
  ogUrl: config.siteUrl,
  twitterCard: 'summary_large_image',
})

// Animations au scroll
const { observeElements } = useScrollAnimation()

onMounted(() => {
  observeElements('.animate-on-scroll')
})
</script>

<template>
  <div>
    <!-- JSON-LD SEO -->
    <JsonLd />

    <!-- Header sticky -->
    <AppHeader />

    <!-- Contenu principal -->
    <main id="main-content">
      <!-- 1. Hero -->
      <HeroSection />

      <!-- 2. Module réservation -->
      <ReservationSection />

      <!-- 3. Services & tarifs -->
      <ServicesSection />

      <!-- 4. À propos -->
      <AProposSection />

      <!-- 5. Avis clients -->
      <AvisSection />

      <!-- 6. Infos pratiques -->
      <InfosPratiquesSection />

      <!-- 7. FAQ -->
      <FaqSection />
    </main>

    <!-- Footer -->
    <AppFooter />

    <!-- Bouton sticky RDV (mobile) -->
    <StickyRdvButton />
  </div>
</template>
