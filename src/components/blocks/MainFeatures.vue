<template>
  <div id="features" class="main-features">
    <div class="main-features__content">
      <h2 class="main-features__title">
        Main Features
      </h2>
      <div class="main-features__desc text-small">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum nisi aliquet volutpat pellentesque volutpat
        est. Sapien in etiam vitae nibh nunc mattis imperdiet sed nullam. Vitae et, tortor pulvinar risus pulvinar sit
        amet. Id vel in nam malesuada.
      </div>
      <div class="main-features__items">
        <div class="main-features__item">
          <img class="main-features__item-img" src="/features/monitoring.svg" alt="monitoring">
          <div class="main-features__item-wrap">
            <div class="main-features__item-title">
              Monitoring 24/7
            </div>
            <div class="main-features__item-desc">
              Lorem ipsum dolor sit amet, consectetur adipis
              cing elit. Elementum nisi aliquet volutpat.
            </div>
          </div>
        </div>
        <div class="main-features__item">
          <img class="main-features__item-img" src="/features/widget-system.svg" alt="widget-system">
          <div class="main-features__item-wrap">
            <div class="main-features__item-title">
              Widget System
            </div>
            <div class="main-features__item-desc">
              Sapien in etiam vitae nibh nunc mattis imperdiet
              sed nullam. Vitae et, tortor pulvinar risus pulvinar.
            </div>
          </div>
        </div>
        <div class="main-features__item">
          <img class="main-features__item-img" src="/features/best-performance.svg" alt="best-performance">
          <div class="main-features__item-wrap">
            <div class="main-features__item-title">
              Best Performance
            </div>
            <div class="main-features__item-desc">
              Lorem ipsum dolor sit amet, consectetur adipis
              cing elit. Elementum nisi aliquet volutpat.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.main-features {
  display: flex;
  align-items: center;
  justify-content: center;

  &__content {
    max-width: $max-content;
    padding: 80px 20px;
    text-align: center;

    @media (width <= $breakpoint-mobile) {
      max-width: $max-content-mobile;
      padding: 77px 20px;
      text-align: left;

    }
  }

  &__title {
    @include h2;

    @media (width <= $breakpoint-mobile) {
      @include h1-m;
    }
  }

  &__desc {
    margin-top: 30px;
    margin-bottom: 80px;
    color: $text-t-secondary;

    @include text-body;

    @media (width <= $breakpoint-mobile) {
      margin-top: 15px;
      margin-bottom: 40px;

      @include text-body-m;
    }
  }

  &__items {
    display: flex;
    gap: 20px;

    @media (width <= $breakpoint-mobile) {
      flex-wrap: wrap;
    }
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    @media (width <= $breakpoint-mobile) {
      flex-direction: row;
      align-items: flex-start;
    }
  }

  &__item-wrap {
    @media (width <= $breakpoint-mobile) {
      padding-left: 30px;
      text-align: left;
    }
  }

  &__item-img {
    width: 60px;
    height: 60px;
  }

  &__item-title {
    margin-top: 30px;
    margin-bottom: 10px;
    font-weight: bold;

    @media (width <= $breakpoint-mobile) {
      @include text-small;

      margin-top: 0;
      margin-bottom: 5px;
    }
  }

  &__item-desc {
    color: $text-t-secondary;

    @include text-small;
  }
}
</style>
