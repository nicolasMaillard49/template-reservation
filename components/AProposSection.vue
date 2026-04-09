<script setup lang="ts">
import { config } from '~/config'
</script>

<template>
  <section
    id="a-propos"
    class="section bg-white"
    aria-labelledby="apropos-title"
  >
    <div class="container-site">
      <div class="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <!-- Photo profil -->
        <div class="animate-on-scroll order-2 md:order-1">
          <div class="relative max-w-sm mx-auto md:mx-0">
            <div class="rounded-3xl overflow-hidden shadow-xl aspect-[3/4] bg-primary-100">
              <img
                :src="config.apropos.photo"
                :alt="`Photo de ${config.apropos.nom}`"
                class="w-full h-full object-cover"
                loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"
              >
              <div
                class="absolute inset-0 hidden items-center justify-center flex-col gap-3 bg-gradient-to-br from-primary-100 to-primary-200"
              >
                <div class="w-20 h-20 rounded-full bg-primary-600/20 flex items-center justify-center">
                  <svg class="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p class="text-primary-700 font-medium text-sm">Photo de profil<br><code class="text-xs">/public/images/profil.jpg</code></p>
              </div>
            </div>

            <!-- Badge expérience -->
            <div class="absolute -bottom-4 -right-4 bg-primary-600 text-white rounded-2xl p-4 shadow-green text-center min-w-[80px]">
              <p class="text-2xl font-display font-bold">15+</p>
              <p class="text-xs font-medium opacity-90">ans<br>d'expérience</p>
            </div>
          </div>
        </div>

        <!-- Contenu -->
        <div class="animate-on-scroll order-1 md:order-2 space-y-6">
          <div>
            <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
              À propos
            </span>
            <h2 id="apropos-title" class="section-title mb-2">
              {{ config.apropos.nom }}
            </h2>
            <p class="text-primary-600 font-medium text-lg">{{ config.apropos.titre }}</p>
          </div>

          <p class="text-neutral-600 leading-relaxed text-lg">
            {{ config.apropos.bio }}
          </p>

          <!-- Spécialités -->
          <div>
            <h3 class="font-semibold text-neutral-900 mb-3">Spécialités</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="spec in config.apropos.specialites"
                :key="spec"
                class="bg-primary-50 text-primary-700 border border-primary-100 px-3 py-1.5 rounded-full text-sm font-medium"
              >
                {{ spec }}
              </span>
            </div>
          </div>

          <!-- Diplômes -->
          <div>
            <h3 class="font-semibold text-neutral-900 mb-3">Formations & Diplômes</h3>
            <ul class="space-y-2">
              <li
                v-for="diplome in config.apropos.diplomes"
                :key="diplome"
                class="flex items-center gap-3 text-neutral-700"
              >
                <svg class="w-5 h-5 text-primary-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span class="text-sm">{{ diplome }}</span>
              </li>
            </ul>
          </div>

          <a href="#reservation" class="btn-primary inline-flex mt-2">
            Prendre rendez-vous
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
