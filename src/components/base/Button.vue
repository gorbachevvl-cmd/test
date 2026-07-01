<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'filled' | 'outlined'
}>(), {
  variant: 'filled',
})
</script>

<template>
  <button class="button text-small" :class="`button--${variant}`">
    <slot />
  </button>
</template>

<style scoped lang="scss">
.button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 238px;
  height: 50px;
  min-height: 50px;
  padding: 0 24px;
  white-space: nowrap;
  cursor: pointer;
  outline: 0;
  border-radius: 68px;
  transition:
    background-color .3s ease,
    transform .25s cubic-bezier(.34, 1.56, .64, 1),
    box-shadow .3s ease,
    border-color .3s ease;

  @media (width <= $breakpoint-mobile) {
    max-width: none;
  }

  // Блик, пробегающий по кнопке при наведении.
  &::after {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    content: "";
    background: linear-gradient(
      120deg,
      transparent 30%,
      rgb(255 255 255 / 35%) 50%,
      transparent 70%
    );
    background-position: 150% 0;
    background-size: 220% 100%;
    border-radius: inherit;
    transition: background-position .7s ease;
  }

  &:hover {
    transform: translateY(-2px);
  }

  &:hover::after {
    background-position: -50% 0;
  }

  &:active {
    transform: translateY(0) scale(.97);
  }

  &:focus-visible {
    outline: 2px solid $red;
    outline-offset: 3px;
  }

  &:hover:not(.button--outlined) {
    background: $btn-p-hover;
    box-shadow: 0 12px 26px rgb(239 42 130 / 35%);
  }

  &:active:not(.button--outlined) {
    background: $btn-p-pressed;
  }

  &--filled {
    color: $text-t-white;
    background: $btn-p-default;
    border: 0;
  }

  &--outlined {
    color: $text-t-secondary;
    background: transparent;
    border: 2px solid $btn-p-border;

    &:hover {
      color: $text-t-white;
      border-color: $red;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .button {
    transition: background-color .3s ease;

    &:hover,
    &:active {
      transform: none;
    }

    &::after {
      display: none;
    }
  }
}
</style>
