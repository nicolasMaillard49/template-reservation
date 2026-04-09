<script setup lang="ts">
import { config } from '~/config'

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { href: '#reservation', label: 'Réserver' },
  { href: '#services', label: 'Services' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#avis', label: 'Avis' },
  { href: '#infos', label: 'Infos pratiques' },
]

onMounted(() => {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 20
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', handleScroll))
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-white/95 backdrop-blur-sm shadow-md'
        : 'bg-white/90 backdrop-blur-sm',
    ]"
    role="banner"
  >
    <div class="container-site">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3 group" aria-label="Accueil">
          <div class="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center shadow-green group-hover:bg-primary-700 transition-colors">
            <span class="text-white text-lg font-display font-bold select-none">
              {{ config.nom.charAt(0) }}
            </span>
          </div>
          <div class="hidden sm:block">
            <p class="font-display font-bold text-neutral-900 text-lg leading-tight">{{ config.nom }}</p>
            <p class="text-neutral-500 text-xs font-medium">{{ config.metier }}</p>
          </div>
        </a>

        <!-- Nav desktop -->
        <nav class="hidden md:flex items-center gap-6" aria-label="Navigation principale">
          <a
            v-for="link in navLinks.slice(1)"
            :key="link.href"
            :href="link.href"
            class="text-neutral-600 hover:text-primary-600 font-medium text-sm transition-colors duration-200 relative group"
          >
            {{ link.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-200"></span>
          </a>
        </nav>

        <!-- CTA + burger -->
        <div class="flex items-center gap-3">
          <a
            href="#reservation"
            class="btn-primary text-sm py-2.5 px-5 hidden sm:inline-flex"
            aria-label="Prendre rendez-vous"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Prendre RDV
          </a>

          <!-- Menu mobile -->
          <button
            class="md:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            :aria-expanded="isMenuOpen"
            aria-controls="mobile-menu"
            aria-label="Menu"
            @click="isMenuOpen = !isMenuOpen"
          >
            <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Menu mobile déroulant -->
      <Transition
        enter-active-class="transition-all duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <nav
          v-if="isMenuOpen"
          id="mobile-menu"
          class="md:hidden pb-4 border-t border-neutral-100 pt-4 space-y-1"
          aria-label="Navigation mobile"
        >
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="block px-4 py-3 rounded-xl text-neutral-700 hover:bg-primary-50 hover:text-primary-700 font-medium transition-colors"
            @click="isMenuOpen = false"
          >
            {{ link.label }}
          </a>
          <div class="pt-2 px-4">
            <a
              href="#reservation"
              class="btn-primary w-full text-sm justify-center"
              @click="isMenuOpen = false"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Prendre rendez-vous
            </a>
          </div>
        </nav>
      </Transition>
    </div>
  </header>
</template>
