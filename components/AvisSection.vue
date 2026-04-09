<script setup lang="ts">
import { avis } from '~/config'
</script>

<template>
  <section
    id="avis"
    class="section bg-neutral-50"
    aria-labelledby="avis-title"
  >
    <div class="container-site">
      <!-- En-tête -->
      <div class="text-center mb-12 animate-on-scroll">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
          Ce qu'ils disent
        </span>
        <h2 id="avis-title" class="section-title mb-4">
          Avis clients
        </h2>
        <!-- Note globale -->
        <div class="flex items-center justify-center gap-3">
          <div class="flex gap-0.5" role="img" aria-label="Note globale : 4.9 sur 5">
            <svg v-for="i in 5" :key="i" class="w-7 h-7 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span class="text-2xl font-display font-bold text-neutral-900">4.9</span>
          <span class="text-neutral-500 text-sm">— 120+ avis Google</span>
        </div>
      </div>

      <!-- Grille avis -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article
          v-for="(avisItem, i) in avis"
          :key="i"
          class="card p-6 animate-on-scroll"
          :style="{ animationDelay: `${i * 0.1}s` }"
        >
          <!-- Header avis -->
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <!-- Avatar initial -->
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
                :style="{ backgroundColor: avatarColor(avisItem.nom) }"
                :aria-label="`Avatar de ${avisItem.nom}`"
              >
                {{ avisItem.nom.charAt(0) }}
              </div>
              <div>
                <p class="font-semibold text-neutral-900 text-sm">{{ avisItem.nom }}</p>
                <p class="text-neutral-500 text-xs">{{ avisItem.date }}</p>
              </div>
            </div>
            <!-- Logo Google -->
            <svg class="w-5 h-5 text-neutral-300 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          </div>

          <!-- Étoiles -->
          <div class="flex gap-0.5 mb-3" :aria-label="`Note : ${avisItem.note} sur 5`" role="img">
            <svg
              v-for="star in 5"
              :key="star"
              :class="['w-4 h-4', star <= avisItem.note ? 'text-amber-400' : 'text-neutral-200']"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>

          <!-- Texte -->
          <p class="text-neutral-700 text-sm leading-relaxed mb-3">
            "{{ avisItem.texte }}"
          </p>

          <!-- Service -->
          <span class="inline-block bg-primary-50 text-primary-600 text-xs font-medium px-2.5 py-1 rounded-full">
            {{ avisItem.service }}
          </span>
        </article>
      </div>

      <!-- CTA Google Avis -->
      <div class="text-center mt-10 animate-on-scroll">
        <p class="text-neutral-600 text-sm mb-4">Vous avez été satisfait·e ? Partagez votre expérience !</p>
        <a
          href="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-outline text-sm"
          aria-label="Laisser un avis sur Google (nouvelle fenêtre)"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Laisser un avis Google
        </a>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
// Génère une couleur de fond cohérente pour l'avatar
function avatarColor(name: string): string {
  const colors = [
    '#059669', '#0284c7', '#7c3aed', '#db2777', '#d97706', '#dc2626'
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}
</script>
