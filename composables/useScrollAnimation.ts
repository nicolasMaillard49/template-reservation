/**
 * Composable pour animer les éléments au scroll (Intersection Observer)
 * Usage: const { observeElements } = useScrollAnimation()
 * Puis dans onMounted: observeElements('.animate-on-scroll')
 */
export function useScrollAnimation() {
  const observeElements = (selector: string = '.animate-on-scroll') => {
    const elements = document.querySelectorAll(selector)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Optionnel: désactiver l'observer après animation
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    elements.forEach((el) => observer.observe(el))

    return observer
  }

  return { observeElements }
}
