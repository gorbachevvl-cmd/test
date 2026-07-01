<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import BurgerIcon from '@/assets/icons/burger.svg?component'
import CloseIcon from '@/assets/icons/close.svg?component'
import Button from '@/components/base/Button.vue'
import MenuMobile from '@/components/MenuMobile.vue'
import { navItems } from '@/constants/navigation'

const isOpenMenuMobile = ref<boolean>(false)

watch(isOpenMenuMobile, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="header text-small">
    <div class="header__wrap">
      <a class="header__logo" href="/" aria-label="Home">
        <img src="/logo.svg" alt="Logo">
      </a>
      <nav class="header__nav" aria-label="Main">
        <ul class="header__menu">
          <li v-for="item in navItems" :key="item.href" class="header__menu-item">
            <a class="header__menu-link" :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
      </nav>
      <Button class="header__auth" variant="outlined">
        Sign UP
      </Button>
      <button
        class="header__burger"
        type="button"
        :aria-label="isOpenMenuMobile ? 'Close menu' : 'Open menu'"
        :aria-expanded="isOpenMenuMobile"
        @click="isOpenMenuMobile = !isOpenMenuMobile"
      >
        <BurgerIcon v-if="!isOpenMenuMobile" class="header__burger-icon" />
        <CloseIcon v-else class="header__burger-icon" />
      </button>
    </div>
    <MenuMobile v-if="isOpenMenuMobile" @navigate="isOpenMenuMobile = false" />
  </header>
</template>

<style scoped lang="scss">
.header {
  position: sticky;
  top: 0;
  z-index: $z-header;
  display: flex;
  justify-content: center;
  height: $header-height;
  padding: 0 20px;
  background: $dark-blue;

  @media (width <= $breakpoint-mobile) {
    height: $header-height-mobile;
  }

  &__wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: $max-content;
    height: 100%;
  }

  &__burger {
    position: absolute;
    top: 0;
    right: 0;
    display: none;
    align-items: center;
    justify-content: center;
    width: 62px;
    height: 100%;
    cursor: pointer;
    background: transparent;
    border: 0;

    @media (width <= $breakpoint-mobile) {
      display: flex;
    }

    &:focus-visible {
      outline: 2px solid $text-t-secondary;
      outline-offset: -2px;
    }
  }

  &__burger-icon {
    width: 32px;
    height: 32px;
    color: $text-t-secondary;
  }

  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 184px;
    min-width: 150px;
    height: 100%;
    cursor: pointer;
    transition: transform .3s cubic-bezier(.34, 1.56, .64, 1);

    &:hover {
      transform: scale(1.05);
    }
  }

  &__nav {
    height: 100%;
  }

  &__menu {
    display: flex;
    height: 100%;

    @media (width <= $breakpoint-mobile) {
      display: none;
    }
  }

  &__menu-item {
    display: flex;
    height: 100%;
  }

  &__menu-link {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 0 18px;
    color: $text-t-secondary;
    text-decoration: none;
    cursor: pointer;
    transition: color .25s ease;

    // Подчёркивание, растущее от центра при наведении.
    &::after {
      position: absolute;
      right: 18px;
      bottom: 22px;
      left: 18px;
      height: 2px;
      content: "";
      background: $red;
      border-radius: 2px;
      transform: scaleX(0);
      transform-origin: center;
      transition: transform .3s cubic-bezier(.22, 1, .36, 1);
    }

    &:hover {
      color: $text-t-white;
    }

    &:hover::after {
      transform: scaleX(1);
    }
  }

  &__auth {
    @media (width <= $breakpoint-mobile) {
      display: none;
    }
  }
}
</style>
