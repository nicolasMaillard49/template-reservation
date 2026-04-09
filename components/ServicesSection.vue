<script setup lang="ts">
import { services } from '~/config'

type Categorie = 'Tous' | 'Coupe' | 'Couleur' | 'Soin'

const categories: Categorie[] = ['Tous', 'Coupe', 'Couleur', 'Soin']
const categorieActive = ref<Categorie>('Tous')

const servicesFiltres = computed(() => {
  if (categorieActive.value === 'Tous') return services
  return services.filter((s) => s.categorie === categorieActive.value)
})
</script>

<template>
  <section
    id="services"
    class="section bg-neutral-50"
    aria-labelledby="services-title"
  >
    <div class="container-site">
      <!-- En-tête -->
      <div class="text-center mb-10 animate-on-scroll">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
          Nos prestations
        </span>
        <h2 id="services-title" class="section-title mb-4">
          Services & Tarifs
        </h2>
        <p class="text-neutral-600 text-lg max-w-lg mx-auto">
          Des prestations adaptées à chaque besoin, réalisées avec des produits professionnels.
        </p>
      </div>

      <!-- Filtres par catégorie -->
      <div class="flex flex-wrap justify-center gap-3 mb-10 animate-on-scroll" role="tablist" aria-label="Filtrer par catégorie">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="[
            'px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
            categorieActive === cat
              ? 'bg-primary-600 text-white shadow-green'
              : 'bg-white text-neutral-600 hover:bg-primary-50 hover:text-primary-700 border border-neutral-200',
          ]"
          role="tab"
          :aria-selected="categorieActive === cat"
          @click="categorieActive = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Grille de services -->
      <Transition name="fade" mode="out-in">
        <div
          :key="categorieActive"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <div
            v-for="service in servicesFiltres"
            :key="service.id"
            class="card group animate-on-scroll"
          >
            <!-- Badge populaire -->
            <div v-if="service.populaire" class="absolute top-4 right-4 z-10">
              <span class="bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                ⭐ Populaire
              </span>
            </div>

            <div class="p-6 flex flex-col h-full relative">
              <!-- Icône catégorie -->
              <div class="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-200">
                <svg
                  class="w-5 h-5 text-primary-600 group-hover:text-white transition-colors duration-200"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                </svg>
              </div>

              <!-- Contenu -->
              <div class="flex-1">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="font-semibold text-neutral-900 text-lg leading-tight">{{ service.nom }}</h3>
                </div>

                <!-- Durée -->
                <div class="flex items-center gap-1.5 text-neutral-500 text-sm mb-3">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{{ service.duree }}</span>
                </div>

                <p class="text-neutral-600 text-sm leading-relaxed mb-4">{{ service.description }}</p>
              </div>

              <!-- Prix + CTA -->
              <div class="flex items-center justify-between pt-4 border-t border-neutral-100">
                <span class="text-2xl font-display font-bold text-neutral-900">
                  {{ service.prix }}€
                </span>
                <a
                  href="#reservation"
                  class="btn-primary text-sm py-2.5 px-5"
                  :aria-label="`Réserver ${service.nom}`"
                >
                  Réserver
                </a>
              </div>
            </div>
          </div>
        </div>
      </Transition>

      <!-- CTA bas de section -->
      <div class="text-center mt-12 animate-on-scroll">
        <p class="text-neutral-600 mb-4">Vous ne trouvez pas ce que vous cherchez ?</p>
        <a :href="`tel:${config.telephone}`" class="btn-outline">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Contactez-nous
        </a>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { config } from '~/config'
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
