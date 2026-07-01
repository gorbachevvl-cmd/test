import type { Directive } from 'vue'

/**
 * v-reveal — плавное появление элемента при попадании во вьюпорт.
 *
 * Навешивает класс `is-revealed`, когда элемент пересекает экран.
 * Стартовое/конечное состояние описывается в CSS (см. main.scss).
 *
 * Модификаторы:
 *   v-reveal           — обычное появление
 *   v-reveal.up        — выезд снизу вверх (по умолчанию)
 *   v-reveal.left      — выезд справа налево
 *   v-reveal.right     — выезд слева направо
 *   v-reveal.zoom      — лёгкий зум
 *
 * Значение (необязательно) — задержка в мс для stagger-эффекта:
 *   v-reveal="120"
 */

const REVEALED = 'is-revealed'

// Уважаем настройку «уменьшить движение» — сразу показываем без анимации.
const prefersReducedMotion = typeof window !== 'undefined'
  && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const observer = typeof IntersectionObserver !== 'undefined'
  ? new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add(REVEALED)
          obs.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
  )
  : null

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal')

    for (const mod of Object.keys(binding.modifiers)) {
      el.classList.add(`reveal--${mod}`)
    }

    const delay = binding.value
    if (typeof delay === 'number' && delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    // Нет поддержки или просили меньше движения — показываем сразу.
    if (!observer || prefersReducedMotion) {
      el.classList.add(REVEALED)
      return
    }

    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
