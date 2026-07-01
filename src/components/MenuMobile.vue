<script setup lang="ts">
import Button from '@/components/base/Button.vue'
import { navItems } from '@/constants/navigation'
</script>

<template>
  <div class="menu-mobile">
    <nav class="menu-mobile__nav" aria-label="Mobile">
      <ul class="menu-mobile__menu">
        <li v-for="item in navItems" :key="item.href" class="menu-mobile__menu-item">
          <a class="menu-mobile__menu-link" :href="item.href">{{ item.label }}</a>
        </li>
      </ul>
    </nav>
    <Button class="menu-mobile__auth" variant="outlined">
      Sign UP
    </Button>
  </div>
</template>

<style scoped lang="scss">
.menu-mobile {
  position: fixed;
  top: $header-height-mobile;
  left: 0;
  z-index: $z-menu-mobile;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: calc(100dvh - #{$header-height-mobile});
  padding: 40px 20px;
  overflow: auto;
  color: $text-t-secondary;
  background: $dark-blue;

  &__menu {
    display: flex;
    flex-direction: column;
  }

  &__menu-link {
    display: block;
    padding: 15px 0;
    color: inherit;
    text-decoration: none;
    cursor: pointer;

    @include h2-m;
  }

  &__auth {
    width: 100%;
    max-width: none;
  }
}
</style>
