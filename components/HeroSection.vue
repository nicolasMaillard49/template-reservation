<script setup lang="ts">
import { config } from '~/config'
import { useHoraires } from '~/composables/useHoraires'

const { estOuvertMaintenant, horaireAujourdhui } = useHoraires()
</script>

<template>
  <section
    id="hero"
    class="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-neutral-50 via-white to-primary-50"
    aria-label="Présentation du salon"
  >
    <!-- Décoration fond -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary-100/40 blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-primary-50/60 blur-2xl"></div>
    </div>

    <div class="container-site relative z-10 py-32 md:py-0">
      <div class="grid md:grid-cols-2 gap-12 md:gap-16 items-center min-h-screen md:min-h-0 md:py-32">
        <!-- Texte -->
        <div class="space-y-8">
          <!-- Badge statut -->
          <div>
            <span
              :class="estOuvertMaintenant ? 'badge-open' : 'badge-closed'"
              role="status"
              :aria-label="estOuvertMaintenant ? 'Salon actuellement ouvert' : 'Salon actuellement fermé'"
            >
              <span
                :class="[
                  'w-2 h-2 rounded-full',
                  estOuvertMaintenant ? 'bg-primary-500 animate-pulse' : 'bg-red-500'
                ]"
                aria-hidden="true"
              ></span>
              {{ estOuvertMaintenant ? 'Ouvert maintenant' : 'Fermé' }}
              <template v-if="!estOuvertMaintenant && horaireAujourdhui !== 'fermé'">
                — Aujourd'hui {{ horaireAujourdhui }}
              </template>
            </span>
          </div>

          <div class="space-y-4">
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-neutral-900 leading-tight">
              Réservez votre<br>
              <span class="text-primary-600">rendez-vous</span><br>
              en ligne
            </h1>
            <p class="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-lg">
              {{ config.slogan }} — à {{ config.ville }}.
              Simple, rapide, disponible 24h/24.
            </p>
          </div>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-4">
            <a
              href="#reservation"
              class="btn-primary text-base py-4 px-8 animate-pulse-green"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Prendre rendez-vous
            </a>
            <a
              href="#services"
              class="btn-outline text-base py-4 px-8"
            >
              Voir nos services
            </a>
          </div>

          <!-- Badges de confiance -->
          <div class="flex flex-wrap gap-6 pt-2">
            <div class="flex items-center gap-2 text-neutral-600">
              <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm font-medium">Confirmation immédiate</span>
            </div>
            <div class="flex items-center gap-2 text-neutral-600">
              <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm font-medium">Annulation gratuite</span>
            </div>
            <div class="flex items-center gap-2 text-neutral-600">
              <svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span class="text-sm font-medium">4.9/5 — 120+ avis</span>
            </div>
          </div>
        </div>

        <!-- Image ambiance -->
        <div class="relative hidden md:block">
          <div class="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-primary-100">
            <!-- Image placeholder (remplacer par votre photo) -->
            <img
              src="/images/hero.jpg"
              alt="Ambiance du salon"
              class="w-full h-full object-cover"
              loading="eager"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"
            >
            <!-- Fallback si pas d'image -->
            <div
              class="absolute inset-0 hidden items-center justify-center flex-col gap-4 bg-gradient-to-br from-primary-100 to-primary-200"
            >
              <div class="w-24 h-24 rounded-full bg-primary-600/20 flex items-center justify-center">
                <svg class="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p class="text-primary-700 font-medium text-center px-8">
                Ajoutez votre photo<br>
                <code class="text-sm text-primary-600">/public/images/hero.jpg</code>
              </p>
            </div>

            <!-- Badge flottant -->
            <div class="absolute bottom-6 left-6 right-6">
              <div class="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-neutral-900">Prochains créneaux disponibles</p>
                    <p class="text-xs text-neutral-500">Aujourd'hui, demain et après-demain</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block" aria-hidden="true">
      <svg class="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </section>
</template>
