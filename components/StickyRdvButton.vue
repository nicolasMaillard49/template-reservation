<script setup lang="ts">
// Bouton sticky RDV mobile — visible seulement sur mobile, disparaît quand on est sur la section #reservation
const isVisible = ref(false)
const isNearReservation = ref(false)

onMounted(() => {
  const reservationSection = document.getElementById('reservation')

  const handleScroll = () => {
    isVisible.value = window.scrollY > 300

    if (reservationSection) {
      const rect = reservationSection.getBoundingClientRect()
      // Masquer si la section réservation est visible à l'écran
      isNearReservation.value = rect.top < window.innerHeight && rect.bottom > 0
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll() // init

  onUnmounted(() => window.removeEventListener('scroll', handleScroll))
})

const shouldShow = computed(() => isVisible.value && !isNearReservation.value)
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-4"
  >
    <div
      v-if="shouldShow"
      class="fixed bottom-6 left-4 right-4 z-50 md:hidden"
      aria-live="polite"
    >
      <a
        href="#reservation"
        class="btn-primary w-full justify-center py-4 text-base shadow-xl"
        aria-label="Prendre rendez-vous — accéder au module de réservation"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Prendre rendez-vous
      </a>
    </div>
  </Transition>
</template>
