/** v-reveal: entrada suave al llegar a la pantalla. Sin movimiento reducido ni observador, el contenido ya es visible. */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      el.classList.add('reveal')
      el.style.transitionDelay = `${binding.value ?? 0}ms`
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting) return
        el.classList.add('in')
        observer.disconnect()
      }, { threshold: 0.12 })
      observer.observe(el)
    }
  })
})
