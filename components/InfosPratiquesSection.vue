<script setup lang="ts">
import { config } from '~/config'
import { useHoraires } from '~/composables/useHoraires'

const { listeHoraires, estOuvertMaintenant } = useHoraires()
</script>

<template>
  <section
    id="infos"
    class="section bg-white"
    aria-labelledby="infos-title"
  >
    <div class="container-site">
      <!-- En-tête -->
      <div class="text-center mb-12 animate-on-scroll">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
          Informations
        </span>
        <h2 id="infos-title" class="section-title">
          Informations pratiques
        </h2>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Horaires -->
        <div class="animate-on-scroll lg:col-span-1">
          <div class="card p-6 h-full">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-neutral-900">Horaires d'ouverture</h3>
                <span :class="estOuvertMaintenant ? 'badge-open' : 'badge-closed'" class="mt-1">
                  <span :class="['w-2 h-2 rounded-full', estOuvertMaintenant ? 'bg-primary-500 animate-pulse' : 'bg-red-500']" aria-hidden="true"></span>
                  {{ estOuvertMaintenant ? 'Ouvert maintenant' : 'Fermé' }}
                </span>
              </div>
            </div>

            <table class="w-full text-sm" aria-label="Tableau des horaires">
              <tbody>
                <tr
                  v-for="jour in listeHoraires"
                  :key="jour.jour"
                  :class="[
                    'border-b border-neutral-100 last:border-0',
                    jour.estAujourdhui ? 'bg-primary-50 rounded-lg' : '',
                  ]"
                >
                  <td class="py-2.5 pr-3 pl-2 font-medium" :class="jour.estAujourdhui ? 'text-primary-700' : 'text-neutral-700'">
                    {{ jour.label }}
                    <span v-if="jour.estAujourdhui" class="ml-1 text-xs text-primary-600 font-semibold">(auj.)</span>
                  </td>
                  <td class="py-2.5 text-right pr-2">
                    <span
                      :class="jour.estFerme ? 'text-red-500' : 'text-primary-600'"
                      class="font-medium"
                    >
                      {{ jour.horaire }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Adresse & Contact -->
        <div class="animate-on-scroll">
          <div class="card p-6 h-full space-y-5">
            <h3 class="font-semibold text-neutral-900 text-lg">Contact & Accès</h3>

            <!-- Adresse -->
            <div class="flex items-start gap-3">
              <div class="w-9 h-9 rounded-lg bg-primary-100 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p class="font-medium text-neutral-900 text-sm mb-0.5">Adresse</p>
                <p class="text-neutral-600 text-sm">{{ config.adresse }}</p>
              </div>
            </div>

            <!-- Téléphone -->
            <div class="flex items-start gap-3">
              <div class="w-9 h-9 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p class="font-medium text-neutral-900 text-sm mb-0.5">Téléphone</p>
                <a
                  :href="`tel:${config.telephone.replace(/\s/g, '')}`"
                  class="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors"
                  :aria-label="`Appeler le ${config.telephone}`"
                >
                  {{ config.telephone }}
                </a>
              </div>
            </div>

            <!-- Email -->
            <div class="flex items-start gap-3">
              <div class="w-9 h-9 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p class="font-medium text-neutral-900 text-sm mb-0.5">Email</p>
                <a
                  :href="`mailto:${config.email}`"
                  class="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors break-all"
                >
                  {{ config.email }}
                </a>
              </div>
            </div>

            <!-- Séparateur -->
            <div class="border-t border-neutral-100"></div>

            <!-- Parking & Transports -->
            <div class="space-y-3">
              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p class="text-neutral-600 text-sm pt-2">{{ config.parking }}</p>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p class="text-neutral-600 text-sm pt-2">{{ config.accesTram }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Carte Google Maps -->
        <div class="animate-on-scroll md:col-span-2 lg:col-span-1">
          <div class="card overflow-hidden h-full min-h-[300px]">
            <iframe
              :src="config.googleMapsEmbed"
              class="w-full h-full min-h-[300px]"
              style="border:0"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              :title="`Carte pour trouver ${config.nom} — ${config.adresse}`"
            ></iframe>
          </div>
        </div>
      </div>

      <!-- CTA RDV -->
      <div class="text-center mt-12 animate-on-scroll">
        <a href="#reservation" class="btn-primary text-base py-4 px-10">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Prendre rendez-vous en ligne
        </a>
      </div>
    </div>
  </section>
</template>
