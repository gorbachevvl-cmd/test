<script setup lang="ts">
import Button from '@/components/base/Button.vue'
</script>

<template>
  <div class="monitor-dashboard">
    <div class="monitor-dashboard__wrap">
      <div class="monitor-dashboard__info">
        <h1 class="monitor-dashboard__title">
          Monitor your business on real-time dashboard
        </h1>
        <div class="monitor-dashboard__desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum nisi aliquet volutpat pellentesque volutpat
          est. Sapien in etiam vitae nibh nunc mattis imperdiet sed nullam.
        </div>
        <Button>Try for free</Button>
      </div>
      <div class="monitor-dashboard__right-content">
        <div class="monitor-dashboard__preview" />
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
    transform: translateX(85px);

    @media (width <= 1000px) {
      transform: translateX(0);
    }

    @media (width <= $breakpoint-mobile) {
      position: static;
      width: 100%;
      height: 100%;
      background: url("/monitor-dashboard/dashboard-mini.svg") no-repeat left center;
      background-size: contain;
    }
  }
}
</style>
