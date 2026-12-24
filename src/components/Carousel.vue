<template>
  <!-- Hero section -->
  <section class="hero-section">
    <div class="hero-slider">
      <div class="hero-bg-grid" aria-hidden="true"></div>
      <div class="hero-bg-glow hero-bg-glow--amber" aria-hidden="true"></div>
      <div class="hero-bg-glow hero-bg-glow--blue" aria-hidden="true"></div>

      <Carousel v-bind="carouselConfig">
        <Slide v-for="slide in 4" :key="slide">
          <div class="hs-item">
            <div class="container">
              <!-- Slide 1: Windows Desktop (Interactive 4-screen Showcase) -->
              <div v-if="slide === 1" class="row align-items-center g-4 g-lg-5">
                <div class="col-lg-5">
                  <div class="hs-text">
                    <span class="hero-eyebrow">
                      <span class="hero-eyebrow-dot"></span>
                      {{ lang === "es" ? "Software Oficial • Gratuito" : "Software Oficial • Gratuito" }}
                    </span>
                    <h2>
                      <span>{{ $t("carousel.slide1.title[0]") }}</span>
                      {{ $t("carousel.slide1.title[1]") }}
                    </h2>
                    <p>{{ $t("carousel.slide1.text") }}</p>
                    <div class="hero-actions">
                      <router-link :to="{ name: 'download' }" class="site-btn hero-btn-primary">
                        <span>{{ $t("carousel.slide1.button1") }}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" x2="12" y1="15" y2="3" />
                        </svg>
                      </router-link>
                      <a
                        href="https://app.louvorja.com.br/"
                        target="_blank"
                        class="site-btn sb-c2 hero-btn-secondary"
                      >
                        <span>{{ $t("carousel.slide1.button2") }}</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M7 17 17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                <div class="col-lg-7">
                  <div class="hero-showcase">
                    <div class="showcase-window">
                      <div class="showcase-topbar">
                        <div class="showcase-dots" aria-hidden="true">
                          <span></span><span></span><span></span>
                        </div>
                        <span class="showcase-label">
                          Louvor JA — {{ desktopScreens[activeScreen].label }}
                        </span>
                        <div class="showcase-spacer"></div>
                      </div>

                      <div class="showcase-viewport">
                        <img
                          v-for="(screen, idx) in desktopScreens"
                          :key="lang + '-' + screen.id"
                          :src="screen.src"
                          :alt="'Louvor JA - ' + screen.label"
                          :class="['showcase-img showcase-img--stacked', { 'is-active': activeScreen === idx }]"
                        />
                      </div>
                    </div>

                    <div class="showcase-tabs" role="tablist" aria-label="Telas do Louvor JA">
                      <button
                        v-for="(screen, idx) in desktopScreens"
                        :key="screen.id"
                        type="button"
                        role="tab"
                        :aria-selected="activeScreen === idx"
                        :class="['showcase-tab', { active: activeScreen === idx }]"
                        @click.stop="selectScreen(idx)"
                      >
                        <span class="showcase-tab-dot"></span>
                        <span>{{ screen.label }}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Slide 2: Web App (005-pt.webp / 002-es.webp) -->
              <div v-else-if="slide === 2" class="row align-items-center g-4 g-lg-5">
                <div class="col-lg-5">
                  <div class="hs-text">
                    <span class="hero-eyebrow hero-eyebrow--blue">
                      <span class="hero-eyebrow-dot"></span>
                      {{ lang === "es" ? "Versión Web • Sin Instalación" : "Versão Web • Sem Instalação" }}
                    </span>
                    <h2>
                      <span>{{ $t("carousel.slide2.title[0]") }}</span>
                      {{ $t("carousel.slide2.title[1]") }}
                    </h2>
                    <p>{{ $t("carousel.slide2.text") }}</p>
                    <div class="hero-actions">
                      <a
                        href="https://app.louvorja.com.br/"
                        target="_blank"
                        class="site-btn hero-btn-primary"
                      >
                        <span>{{ $t("carousel.slide2.button1") }}</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M7 17 17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                <div class="col-lg-7">
                  <div class="hero-showcase">
                    <div class="showcase-window showcase-window--browser">
                      <div class="showcase-topbar">
                        <div class="showcase-dots" aria-hidden="true">
                          <span></span><span></span><span></span>
                        </div>
                        <div class="browser-url-pill">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                          <span>app.louvorja.com.br</span>
                        </div>
                        <div class="showcase-spacer"></div>
                      </div>

                      <div class="showcase-viewport">
                        <img
                          :src="lang === 'es' ? img005Es : img005Pt"
                          alt="Louvor JA Web"
                          class="showcase-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Slide 3: Multiplataforma / Comunidade (Flute, Piano, Violin: 006, 007, 008) -->
              <div v-else-if="slide === 3" class="row align-items-center g-4 g-lg-5">
                <div class="col-lg-5">
                  <div class="hs-text">
                    <span class="hero-eyebrow hero-eyebrow--purple">
                      <span class="hero-eyebrow-dot"></span>
                      {{ lang === "es" ? "Comunidad • Windows, Linux y Mac" : "Comunidade • Windows, Linux e Mac" }}
                    </span>
                    <h2>
                      <span>{{ $t("carousel.slide3.title[0]") }}</span>
                      {{ $t("carousel.slide3.title[1]") }}
                    </h2>
                    <p>{{ $t("carousel.slide3.text") }}</p>
                    <div class="hero-actions">
                      <router-link :to="{ name: 'community' }" class="site-btn hero-btn-primary">
                        <span>{{ $t("carousel.slide3.button1") }}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </router-link>
                    </div>
                  </div>
                </div>

                <div class="col-lg-7">
                  <div class="hero-showcase">
                    <div class="showcase-window">
                      <div class="showcase-topbar">
                        <div class="showcase-dots" aria-hidden="true">
                          <span></span><span></span><span></span>
                        </div>
                        <span class="showcase-label">
                          Louvor JA — {{ communityScreens[activeCommunityScreen].label }}
                        </span>
                        <div class="showcase-spacer"></div>
                      </div>

                      <div class="showcase-viewport showcase-viewport--community">
                        <img
                          v-for="(screen, idx) in communityScreens"
                          :key="lang + '-comm-' + screen.id"
                          :src="screen.src"
                          :alt="'Louvor JA ' + screen.label"
                          :class="['showcase-img showcase-img--stacked', { 'is-active': activeCommunityScreen === idx }]"
                        />
                      </div>
                    </div>

                    <div class="showcase-tabs" role="tablist" aria-label="Versões da Comunidade">
                      <button
                        v-for="(screen, idx) in communityScreens"
                        :key="screen.id"
                        type="button"
                        role="tab"
                        :aria-selected="activeCommunityScreen === idx"
                        :class="['showcase-tab showcase-tab--purple', { active: activeCommunityScreen === idx }]"
                        @click.stop="selectCommunityScreen(idx)"
                      >
                        <span class="showcase-tab-dot"></span>
                        <span>{{ screen.label }}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Slide 4: Doação -->
              <div v-else class="row align-items-center g-4 g-lg-5">
                <div class="col-lg-5">
                  <div class="hs-text">
                    <span class="hero-eyebrow">
                      <span class="hero-eyebrow-dot"></span>
                      {{ lang === "es" ? "100% Gratuito • Apoye el Proyecto" : "100% Gratuito • Apoie o Projeto" }}
                    </span>
                    <h2>
                      {{ $t("carousel.slide4.title[0]") }}
                      <span>{{ $t("carousel.slide4.title[1]") }}</span>
                    </h2>
                    <p>{{ $t("carousel.slide4.text") }}</p>
                    <div class="hero-actions">
                      <router-link :to="{ name: 'donation' }" class="site-btn hero-btn-primary">
                        <span>{{ $t("carousel.slide4.button1") }}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                      </router-link>
                    </div>
                  </div>
                </div>

                <div class="col-lg-7">
                  <div class="donation-showcase-card">
                    <div class="donation-showcase-header">
                      <div class="donation-showcase-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                      </div>
                      <div>
                        <h4>{{ lang === "es" ? "¿Por qué apoyar a Louvor JA?" : "Por que apoiar o Louvor JA?" }}</h4>
                        <span>{{ lang === "es" ? "Proyecto mantenido con la ayuda de la comunidad" : "Projeto mantido com a ajuda da comunidade" }}</span>
                      </div>
                    </div>

                    <div class="donation-highlights">
                      <div class="donation-highlight-item">
                        <span class="dh-check" aria-hidden="true">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                        <div>
                          <strong>{{ lang === "es" ? "100% Gratuito para Iglesias" : "100% Gratuito para Igrejas" }}</strong>
                          <p>{{ lang === "es" ? "Sin suscripciones, sin anuncios y sin límites de uso." : "Sem mensalidades, sem anúncios e sem limites de uso." }}</p>
                        </div>
                      </div>

                      <div class="donation-highlight-item">
                        <span class="dh-check" aria-hidden="true">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                        <div>
                          <strong>{{ lang === "es" ? "Servidores y Actualizaciones" : "Servidores e Atualizações" }}</strong>
                          <p>{{ lang === "es" ? "Ayuda a mantener la web, descargas y nuevas funciones." : "Ajuda a manter a versão web, downloads e novos recursos." }}</p>
                        </div>
                      </div>

                      <div class="donation-highlight-item">
                        <span class="dh-check" aria-hidden="true">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                        <div>
                          <strong>{{ lang === "es" ? "PIX o PayPal" : "PIX ou PayPal" }}</strong>
                          <p>{{ lang === "es" ? "Contribuya con cualquier valor de forma rápida y segura." : "Contribua com qualquer valor de forma rápida e segura." }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="donation-showcase-footer">
                      <span class="ds-pill">Sem Anúncios</span>
                      <span class="ds-pill">Uso Ilimitado</span>
                      <span class="ds-pill">PIX</span>
                      <span class="ds-pill">PayPal</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Slide>

        <template #addons>
          <Navigation />
          <Pagination />
        </template>
      </Carousel>
    </div>
  </section>
  <!-- Hero section end -->
</template>

<script>
import "vue3-carousel/carousel.css";
import { Carousel, Slide, Pagination, Navigation } from "vue3-carousel";

import img001Pt from "@/assets/imgs/001-pt.webp";
import img002Pt from "@/assets/imgs/002-pt.webp";
import img003Pt from "@/assets/imgs/003-pt.webp";
import img004Pt from "@/assets/imgs/004-pt.webp";
import img005Pt from "@/assets/imgs/005-pt.webp";
import img001Es from "@/assets/imgs/001-es.webp";
import img002Es from "@/assets/imgs/002-es.webp";
import img003Es from "@/assets/imgs/003-es.webp";
import img004Es from "@/assets/imgs/004-es.webp";
import img005Es from "@/assets/imgs/005-es.webp";
import imgCommunity from "@/assets/imgs/photo-community.webp";

const extraCommunityAssets = import.meta.glob("@/assets/imgs/00{6,7,8}*.webp", {
  eager: true,
  import: "default",
});

function resolveCommunityScreen(num, lang) {
  const candidates = [
    `/src/assets/imgs/${num}-${lang}.webp`,
    `/src/assets/imgs/${num}-pt.webp`,
    `/src/assets/imgs/${num}.webp`,
  ];
  for (const path of candidates) {
    if (extraCommunityAssets[path]) return extraCommunityAssets[path];
  }
  return imgCommunity;
}

export default {
  name: "CarouselComponent",
  components: {
    Carousel,
    Slide,
    Pagination,
    Navigation,
  },
  data: () => ({
    img005Pt,
    img005Es,
    imgCommunity,
    activeScreen: 0,
    activeCommunityScreen: 0,
    screenTimer: null,
    carouselConfig: {
      itemsToShow: 1,
      wrapAround: true,
      autoplay: 12000,
      pauseAutoplayOnHover: true,
      transition: 750,
    },
  }),
  computed: {
    lang() {
      return this.$i18n.locale;
    },
    desktopScreens() {
      if (this.lang === "es") {
        return [
          { id: "proyeccion", label: "Proyección", src: img001Es },
          { id: "operador", label: "Operador", src: img002Es },
          { id: "himnario", label: "Himnario", src: img003Es },
          { id: "biblia", label: "Biblia", src: img004Es },
        ];
      }
      return [
        { id: "projecao", label: "Projeção", src: img001Pt },
        { id: "coletaneas", label: "Coletâneas", src: img002Pt },
        { id: "hinario", label: "Hinário", src: img003Pt },
        { id: "biblia", label: "Bíblia", src: img004Pt },
      ];
    },
    communityScreens() {
      return [
        { id: "flute", label: "Flute", src: resolveCommunityScreen("006", this.lang) },
        { id: "piano", label: "Piano", src: resolveCommunityScreen("007", this.lang) },
        { id: "violin", label: "Violin", src: resolveCommunityScreen("008", this.lang) },
      ];
    },
  },
  mounted() {
    this.startScreenCycle();
  },
  beforeUnmount() {
    this.stopScreenCycle();
  },
  methods: {
    selectScreen(idx) {
      this.activeScreen = idx;
      this.startScreenCycle();
    },
    selectCommunityScreen(idx) {
      this.activeCommunityScreen = idx;
      this.startScreenCycle();
    },
    startScreenCycle() {
      this.stopScreenCycle();
      this.screenTimer = setInterval(() => {
        this.activeScreen = (this.activeScreen + 1) % this.desktopScreens.length;
        this.activeCommunityScreen = (this.activeCommunityScreen + 1) % this.communityScreens.length;
      }, 3800);
    },
    stopScreenCycle() {
      if (this.screenTimer) {
        clearInterval(this.screenTimer);
        this.screenTimer = null;
      }
    },
  },
};
</script>

<style>
.hero-slider {
  position: relative;
  background: linear-gradient(160deg, #0d1527 0%, #0b1120 55%, #090e1a 100%);
  overflow: hidden;
}

.hero-bg-grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, #000 35%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, #000 35%, transparent 100%);
  pointer-events: none;
  z-index: 0;
}

.hero-bg-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
  z-index: 0;
}

.hero-bg-glow--amber {
  top: -120px;
  right: 12%;
  width: 460px;
  height: 460px;
  background: rgba(251, 191, 36, 0.12);
}

.hero-bg-glow--blue {
  bottom: -140px;
  left: 6%;
  width: 420px;
  height: 420px;
  background: rgba(56, 189, 248, 0.1);
}

.hero-slider .carousel {
  position: relative;
  z-index: 1;
}

.hero-slider .hs-item {
  width: 100%;
  min-height: 700px;
  padding-top: 120px;
  padding-bottom: 72px;
}

.hero-slider .hs-item .container {
  width: 100%;
}

.hero-slider .hs-item .row {
  width: auto;
}

.hero-slider .hs-text {
  max-width: 500px;
  text-align: left;
}

.hero-slider .hs-text--centered {
  max-width: 680px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 13px;
  margin-bottom: 20px;
  border-radius: 9999px;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.24);
  color: #fbbf24;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.hero-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
}

.hero-eyebrow--blue {
  background: rgba(56, 189, 248, 0.1);
  border-color: rgba(56, 189, 248, 0.28);
  color: #38bdf8;
}

.hero-eyebrow--purple {
  background: rgba(192, 132, 252, 0.1);
  border-color: rgba(192, 132, 252, 0.28);
  color: #c084fc;
}

.hero-slider .hs-text h2 {
  font-size: clamp(2.1rem, 3.8vw, 3.45rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.025em;
  margin-bottom: 20px;
  overflow-wrap: normal;
  word-break: normal;
  hyphens: none;
}

.hero-slider .hs-text p {
  color: #cbd5e1;
  font-size: 15.5px;
  line-height: 1.65;
  margin-bottom: 30px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.hero-actions--centered {
  justify-content: center;
}

.hero-slider .hs-item .hero-btn-primary,
.hero-slider .hs-item .hero-btn-secondary {
  margin: 0;
  min-width: auto;
  padding: 13px 24px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
}

.hero-slider .hs-item .hero-btn-secondary {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #f8fafc;
  box-shadow: none;
}

.hero-slider .hs-item .hero-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.28);
  color: #ffffff;
  transform: translateY(-2px);
}

/* Showcase Window Frame */
.hero-showcase {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.showcase-window {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.04) inset;
}

.showcase-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.showcase-dots {
  display: flex;
  align-items: center;
  gap: 6px;
}

.showcase-dots span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
}

.showcase-dots span:nth-child(1) {
  background: rgba(248, 113, 113, 0.75);
}

.showcase-dots span:nth-child(2) {
  background: rgba(251, 191, 36, 0.75);
}

.showcase-dots span:nth-child(3) {
  background: rgba(74, 222, 128, 0.75);
}

.showcase-label {
  font-size: 12px;
  font-weight: 500;
  color: #94a3b8;
  letter-spacing: 0.01em;
}

.browser-url-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 12px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
  font-size: 11.5px;
  font-weight: 500;
}

.showcase-spacer {
  width: 39px;
}

.showcase-viewport {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #0b1120;
  overflow: hidden;
}

.showcase-viewport--community {
  aspect-ratio: 1920 / 1045;
}

.showcase-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.showcase-img--stacked {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.35s ease;
  pointer-events: none;
}

.showcase-img--stacked.is-active {
  opacity: 1;
  pointer-events: auto;
}

/* Interactive Screen Switcher Tabs */
.showcase-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.showcase-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #94a3b8;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.showcase-tab:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #f8fafc;
}

.showcase-tab.active {
  background: rgba(251, 191, 36, 0.14);
  border-color: rgba(251, 191, 36, 0.36);
  color: #fbbf24;
}

.showcase-tab--purple.active {
  background: rgba(192, 132, 252, 0.14);
  border-color: rgba(192, 132, 252, 0.36);
  color: #c084fc;
}

/* Slide 4 Donation Showcase Card */
.donation-showcase-card {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  border-radius: 16px;
  padding: 18px 20px;
  background: rgba(15, 23, 42, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  text-align: left;
}

.donation-showcase-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  margin-bottom: 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.donation-showcase-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(251, 191, 36, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.3);
  color: #fbbf24;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.donation-showcase-header h4 {
  margin: 0 0 2px;
  font-size: 16px;
  font-weight: 700;
  color: #f8fafc;
}

.donation-showcase-header span {
  font-size: 12.5px;
  color: #94a3b8;
}

.donation-highlights {
  display: flex;
  flex-direction: column;
  gap: 11px;
  margin-bottom: 14px;
}

.donation-highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.dh-check {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: rgba(74, 222, 128, 0.12);
  border: 1px solid rgba(74, 222, 128, 0.28);
  color: #4ade80;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.donation-highlight-item strong {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
  margin-bottom: 1px;
}

.hero-slider .hs-item .donation-highlight-item p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.4;
  color: #94a3b8;
}

.donation-showcase-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.ds-pill {
  padding: 4px 11px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  color: #cbd5e1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.showcase-tab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.65;
}

.showcase-tab.active .showcase-tab-dot {
  opacity: 1;
}

.screen-fade-enter-active,
.screen-fade-leave-active {
  transition: opacity 0.25s ease;
}

.screen-fade-enter-from,
.screen-fade-leave-to {
  opacity: 0;
}

/* Customização das setas de navegação no desktop */
.hero-slider .carousel__prev,
.hero-slider .carousel__next {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
  z-index: 10;
  margin: 0 12px;
}

@media (min-width: 992px) and (max-width: 1400px) {
  .hero-slider .hs-item {
    padding-left: 64px;
    padding-right: 64px;
  }
}

.hero-slider .carousel__prev:hover,
.hero-slider .carousel__next:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.3);
  color: #ffffff;
}

.hero-slider .carousel__prev:hover .carousel__icon,
.hero-slider .carousel__next:hover .carousel__icon {
  fill: #ffffff;
}

.carousel__icon {
  fill: currentColor;
  width: 20px;
  height: 20px;
  transition: fill 0.2s ease;
}

/* Paginação com dots/pills elegantes */
.hero-slider .carousel__pagination {
  margin-top: -36px;
  padding-bottom: 24px;
  z-index: 10;
  position: relative;
}

.hero-slider .carousel__pagination button {
  width: 24px;
  height: 4px;
  border-radius: 4px;
  opacity: 0.25;
  background: #ffffff;
  margin: 0 4px;
  padding: 0;
  transition: all 0.3s ease;
}

.hero-slider .carousel__pagination .carousel__pagination-button--active {
  opacity: 1;
  background: #fbbf24;
  width: 36px;
}

.carousel__slide {
  overflow: hidden;
  width: 100%;
}

/* Responsividade */
@media (max-width: 991px) {
  .hero-slider .carousel__prev,
  .hero-slider .carousel__next {
    display: none !important;
  }

  .hero-slider .hs-item {
    min-height: auto;
    padding-top: 112px;
    padding-bottom: 56px;
  }

  .hero-slider .hs-text {
    max-width: 100%;
    text-align: center;
    margin: 0 auto 12px;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-slider .hs-text h2 {
    font-size: 34px;
    line-height: 1.12;
    margin-bottom: 14px;
  }

  .hero-slider .hs-text p {
    margin-bottom: 22px;
  }

  .hero-slider .carousel__pagination {
    margin-top: 0;
    padding-bottom: 26px;
  }
}

@media (max-width: 480px) {
  .hero-slider .hs-text h2 {
    font-size: 28px;
    line-height: 1.15;
  }

  .showcase-topbar {
    padding: 8px 10px;
  }

  .showcase-label {
    font-size: 11px;
  }

  .showcase-tab {
    padding: 5px 11px;
    font-size: 12px;
  }
}
</style>
