<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Button from '@/components/base/Button.vue'

// Лёгкий parallax дашборда от движения мыши — добавляет глубины.
const parallax = ref({ x: 0, y: 0 })

let frame = 0
const reduceMotion = typeof window !== 'undefined'
  && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function onMouseMove(e: MouseEvent) {
  if (reduceMotion)
    return
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    // Смещение в пределах ±18px относительно центра экрана.
    const nx = (e.clientX / window.innerWidth - 0.5) * 2
    const ny = (e.clientY / window.innerHeight - 0.5) * 2
    parallax.value = { x: nx * 18, y: ny * 12 }
  })
}

onMounted(() => {
  // Parallax только на устройствах с мышью (десктоп).
  if (window.matchMedia('(pointer: fine)').matches)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<template>
  <div class="monitor-dashboard">
    <div class="monitor-dashboard__wrap">
      <div class="monitor-dashboard__info">
        <h1 class="monitor-dashboard__title intro intro--1">
          Monitor your business on real-time dashboard
        </h1>
        <div class="monitor-dashboard__desc intro intro--2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum nisi aliquet volutpat pellentesque volutpat
          est. Sapien in etiam vitae nibh nunc mattis imperdiet sed nullam.
        </div>
        <div class="intro intro--3 monitor-dashboard__button-wrap">
          <Button>Try for free</Button>
        </div>
      </div>
      <div class="monitor-dashboard__right-content intro intro--2">
        <div
          class="monitor-dashboard__preview"
          :style="{ '--px': `${parallax.x}px`, '--py': `${parallax.y}px` }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.monitor-dashboard {
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;
  height: 815px;
  overflow: hidden;

  &__button-wrap {
    width: 100%;
  }

  @media (width <= $breakpoint-mobile) {
    height: auto;
    margin-bottom: 170px;
    overflow: initial;
  }

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: $z-behind;
    box-sizing: border-box;
    display: block;
    width: 100%;
    height: 100%;
    margin-top: -210px;
    content: "";
    background: $dark-blue;
    border-bottom: 17px solid $red;
    transform: skewY(-8deg);

    @media (width <= $breakpoint-mobile) {
      height: calc(100% + 180px);
      margin-top: -60px;
    }
  }

  @media (width <= $breakpoint-mobile) {
    max-height: none;
  }

  &__wrap {
    display: flex;
    align-items: center;
    width: 100%;
    max-width: $max-content;
    padding: 0 20px;
    padding-top: 110px;
    margin-top: -180px;

    @media (width <= $breakpoint-mobile) {
      flex-direction: column-reverse;
      max-width: $max-content-mobile;
      padding-top: 40px;
      margin-top: 0;

    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    width: 50vw;
    max-width: 550px;
    margin-top: -90px;

    @media (width <= $breakpoint-mobile) {
      align-items: center;
      justify-content: center;
      width: 100%;
      margin-top: 0;
    }

  }

  &__title {
    color: $text-t-white;

    @include h1;

    @media (width <= $breakpoint-mobile) {
      @include h1-m;

      margin-top: 25px;
    }
  }

  &__desc {
    margin-top: 15px;
    margin-bottom: 50px;
    color: $text-t-secondary;

    @media (width <= $breakpoint-mobile) {
      margin-bottom: 25px;

      @include text-body-m;

    }
  }

  &__right-content {
    position: relative;
    display: flex;
    height: 554px;

    @media (width <= $breakpoint-mobile) {
      justify-content: center;
      width: 100%;
      height: 252px;
    }
  }

  &__preview {
    position: absolute;
    width: 873px;
    height: 100%;
    background: url("/monitor-dashboard/dashboard.svg") no-repeat;

    // Базовый сдвиг + parallax от мыши (переменные задаёт скрипт).
    transform: translateX(85px) translate3d(var(--px, 0), var(--py, 0), 0);
    transition: transform .4s cubic-bezier(.22, 1, .36, 1);

    @media (width <= 1000px) {
      transform: translateX(0) translate3d(var(--px, 0), var(--py, 0), 0);
    }

    @media (width <= $breakpoint-mobile) {
      position: static;
      width: 100%;
      height: 100%;
      background: url("/monitor-dashboard/dashboard-mini.svg") no-repeat left center;
      background-size: contain;
      transform: none;
    }
  }

}
</style>
