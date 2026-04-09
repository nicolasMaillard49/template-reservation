<script setup lang="ts">
import { config } from '~/config'

// Vérifie si le lien Calendly est configuré
const isCalendlyConfigured = computed(() =>
  config.calendlyUrl !== 'https://calendly.com/votre-lien' &&
  config.calendlyUrl.startsWith('https://calendly.com/')
)
</script>

<template>
  <section
    id="reservation"
    class="section bg-white"
    aria-labelledby="reservation-title"
  >
    <div class="container-site">
      <!-- En-tête -->
      <div class="text-center mb-12 animate-on-scroll">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
          Réservation en ligne
        </span>
        <h2 id="reservation-title" class="section-title mb-4">
          Prenez rendez-vous<br>
          <span class="text-primary-600">en 3 étapes</span>
        </h2>
        <p class="text-neutral-600 text-lg max-w-xl mx-auto">
          Simple, rapide et disponible 24h/24. Choisissez le créneau qui vous convient.
        </p>
      </div>

      <!-- 3 étapes -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-on-scroll">
        <div
          v-for="(etape, i) in etapes"
          :key="i"
          class="flex flex-col items-center text-center p-6 rounded-2xl bg-neutral-50 hover:bg-primary-50 transition-colors duration-200"
        >
          <div class="w-14 h-14 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl font-display font-bold mb-4 shadow-green">
            {{ i + 1 }}
          </div>
          <h3 class="font-semibold text-neutral-900 mb-2">{{ etape.titre }}</h3>
          <p class="text-sm text-neutral-600">{{ etape.description }}</p>
        </div>
      </div>

      <!-- Module Calendly ou fallback -->
      <div class="animate-on-scroll">
        <template v-if="isCalendlyConfigured">
          <!-- Iframe Calendly -->
          <div class="rounded-3xl overflow-hidden shadow-lg border border-neutral-200 bg-white">
            <div class="bg-primary-600 px-6 py-4 flex items-center gap-3">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span class="text-white font-semibold">Choisissez votre créneau</span>
            </div>
            <iframe
              :src="`${config.calendlyUrl}?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=059669`"
              class="calendly-iframe w-full"
              title="Calendrier de réservation"
              loading="lazy"
              allow="payment"
            ></iframe>
          </div>
          <p class="text-center text-sm text-neutral-500 mt-4">
            Vous recevrez une confirmation par email immédiatement après votre réservation.
          </p>
        </template>

        <!-- Fallback si Calendly non configuré -->
        <template v-else>
          <div class="rounded-3xl border-2 border-dashed border-primary-200 bg-primary-50/50 p-12 text-center">
            <div class="w-20 h-20 rounded-2xl bg-primary-100 flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-neutral-900 mb-2">Module de réservation</h3>
            <p class="text-neutral-600 mb-2">
              Configurez votre lien Calendly dans <code class="bg-white px-2 py-0.5 rounded text-primary-600 font-mono text-sm">config.ts</code>
            </p>
            <p class="text-sm text-neutral-500 mb-8">
              Créez votre compte gratuit sur <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" class="text-primary-600 underline hover:text-primary-700">calendly.com</a> et copiez votre lien de réservation.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                :href="`tel:${config.telephone}`"
                class="btn-primary"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Réserver par téléphone
              </a>
              <a
                :href="`mailto:${config.email}`"
                class="btn-outline"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Réserver par email
              </a>
            </div>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
const etapes = [
  {
    titre: 'Choisir votre service',
    description: 'Sélectionnez la prestation souhaitée et choisissez le créneau disponible qui vous convient.',
  },
  {
    titre: 'Confirmer le rendez-vous',
    description: 'Renseignez vos coordonnées et validez. Une confirmation vous est envoyée par email instantanément.',
  },
  {
    titre: 'Préparer votre visite',
    description: 'Arrivez serein·e. Vous recevrez un rappel 24h avant votre rendez-vous.',
  },
]
</script>
