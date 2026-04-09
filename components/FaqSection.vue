<script setup lang="ts">
import { faq } from '~/config'

const openIndex = ref<number | null>(null)

const toggle = (i: number) => {
  openIndex.value = openIndex.value === i ? null : i
}
</script>

<template>
  <section
    id="faq"
    class="section bg-neutral-50"
    aria-labelledby="faq-title"
  >
    <div class="container-site">
      <div class="max-w-3xl mx-auto">
        <!-- En-tête -->
        <div class="text-center mb-12 animate-on-scroll">
          <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Questions fréquentes
          </span>
          <h2 id="faq-title" class="section-title mb-4">
            FAQ
          </h2>
          <p class="text-neutral-600 text-lg">
            Vous avez des questions ? Voici les réponses aux questions les plus fréquentes.
          </p>
        </div>

        <!-- Accordéon FAQ -->
        <div class="space-y-3 animate-on-scroll">
          <div
            v-for="(item, i) in faq"
            :key="i"
            class="card overflow-hidden"
          >
            <button
              class="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-neutral-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
              :aria-expanded="openIndex === i"
              :aria-controls="`faq-answer-${i}`"
              @click="toggle(i)"
            >
              <span class="font-semibold text-neutral-900 text-base leading-snug">
                {{ item.question }}
              </span>
              <svg
                :class="['w-5 h-5 text-primary-600 shrink-0 transition-transform duration-200', openIndex === i ? 'rotate-45' : '']"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
            </button>

            <Transition
              enter-active-class="transition-all duration-200 ease-out overflow-hidden"
              enter-from-class="max-h-0 opacity-0"
              enter-to-class="max-h-96 opacity-100"
              leave-active-class="transition-all duration-150 ease-in overflow-hidden"
              leave-from-class="max-h-96 opacity-100"
              leave-to-class="max-h-0 opacity-0"
            >
              <div
                v-if="openIndex === i"
                :id="`faq-answer-${i}`"
                class="px-6 pb-5 pt-0"
              >
                <div class="h-px bg-neutral-100 mb-4"></div>
                <p class="text-neutral-600 leading-relaxed">{{ item.reponse }}</p>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Contact si autre question -->
        <div class="mt-10 text-center p-8 rounded-2xl bg-primary-50 border border-primary-100 animate-on-scroll">
          <p class="text-neutral-700 font-medium mb-2">Vous avez une autre question ?</p>
          <p class="text-neutral-600 text-sm mb-5">
            N'hésitez pas à nous contacter directement.
          </p>
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <a :href="`tel:${config.telephone}`" class="btn-primary text-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Appeler
            </a>
            <a :href="`mailto:${config.email}`" class="btn-outline text-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Envoyer un email
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { config } from '~/config'
</script>
