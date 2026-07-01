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
  transition: background-color ease .3s;

  @media (width <= $breakpoint-mobile) {
    max-width: none;
  }

  &:hover:not(.button--outlined) {
    background: $btn-p-hover;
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
  }
}
</style>
