<template>
  <header class="header-section">
    <router-link to="/" class="site-logo">
      <div class="d-flex align-items-center">
        <img src="@/assets/imgs/logo.svg" alt="" />
        <div class="text-logo">
          {{ $t("logo.text-normal") }}
          <span>JA</span>
        </div>
      </div>
    </router-link>

    <button
      class="mobile-menu-btn"
      @click="isMobileMenuOpen = !isMobileMenuOpen"
      :class="{ open: isMobileMenuOpen }"
      aria-label="Abrir menu"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <ul class="main-menu" :class="{ 'mobile-open': isMobileMenuOpen }">
      <li v-for="item in visibleNavItems" :key="item.key">
        <router-link
          :to="item.to"
          :class="{ 'router-link-active': isItemActive(item) }"
          @click="closeMenus"
        >
          {{ $t(item.labelKey) }}
        </router-link>
      </li>

      <!-- Progressive "Mais" dropdown when viewport shrinks -->
      <li v-if="overflowNavItems.length > 0 && !isMobileView" class="more-menu-item">
        <button
          type="button"
          class="more-menu-btn"
          :class="{ active: isAnyOverflowActive, open: isMoreOpen }"
          @click.stop="isMoreOpen = !isMoreOpen"
          aria-haspopup="true"
          :aria-expanded="isMoreOpen"
        >
          <span>{{ $i18n.locale === "es" ? "Más" : "Mais" }}</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            :style="{
              transform: isMoreOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease',
            }"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        <ul v-if="isMoreOpen" class="more-dropdown">
          <li v-for="item in overflowNavItems" :key="item.key">
            <router-link
              :to="item.to"
              :class="{ 'router-link-active': isItemActive(item) }"
              @click="closeMenus"
            >
              {{ $t(item.labelKey) }}
            </router-link>
          </li>
        </ul>
      </li>

      <li class="nav-controls-group">
        <div class="lang-toggle">
          <span
            @click="changeLocale('pt')"
            :class="{ active: $i18n.locale === 'pt' }"
            >PT</span
          >
          <span
            @click="changeLocale('es')"
            :class="{ active: $i18n.locale === 'es' }"
            >ES</span
          >
        </div>

        <button
          type="button"
          class="theme-toggle-btn"
          :aria-label="theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'"
          :title="theme === 'light' ? 'Modo escuro' : 'Modo claro'"
          @click="toggleTheme"
        >
          <svg
            v-if="theme === 'dark'"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
          <svg
            v-else
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </button>
      </li>
    </ul>
  </header>
</template>

<script>
const NAV_ITEMS = [
  { key: "home", to: { name: "home" }, labelKey: "menu.home" },
  { key: "about", to: { name: "about" }, labelKey: "menu.about" },
  { key: "download", to: { name: "download" }, labelKey: "menu.download" },
  { key: "community", to: { name: "community" }, labelKey: "menu.community" },
  { key: "help", to: { name: "help" }, labelKey: "menu.help" },
  { key: "contact", to: { name: "contact" }, labelKey: "menu.contact" },
  { key: "donation", to: { name: "donation" }, labelKey: "menu.donation" },
];

export default {
  name: "HeaderLayout",
  data() {
    return {
      isMobileMenuOpen: false,
      isMoreOpen: false,
      theme: "dark",
      viewportWidth: typeof window !== "undefined" ? window.innerWidth : 1440,
    };
  },
  mounted() {
    const saved = localStorage.getItem("theme");
    this.theme = saved === "light" ? "light" : "dark";
    this.applyTheme();

    window.addEventListener("resize", this.onResize, { passive: true });
    document.addEventListener("click", this.onDocumentClick);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.onResize);
    document.removeEventListener("click", this.onDocumentClick);
  },
  computed: {
    isMobileView() {
      return this.viewportWidth <= 680;
    },
    visibleCount() {
      if (this.isMobileView) return NAV_ITEMS.length;
      if (this.viewportWidth >= 1260) return 7;
      if (this.viewportWidth >= 1120) return 5;
      if (this.viewportWidth >= 1000) return 4;
      if (this.viewportWidth >= 880) return 3;
      if (this.viewportWidth >= 780) return 2;
      return 1;
    },
    visibleNavItems() {
      return NAV_ITEMS.slice(0, this.visibleCount);
    },
    overflowNavItems() {
      return NAV_ITEMS.slice(this.visibleCount);
    },
    isAnyOverflowActive() {
      return this.overflowNavItems.some((item) => this.isItemActive(item));
    },
    flag() {
      const flags = {
        pt: "br",
        es: "es",
      };
      return flags[this.$i18n.locale] || "br";
    },
  },
  methods: {
    onResize() {
      this.viewportWidth = window.innerWidth;
      if (this.overflowNavItems.length === 0) {
        this.isMoreOpen = false;
      }
      if (!this.isMobileView) {
        this.isMobileMenuOpen = false;
      }
    },
    onDocumentClick(e) {
      if (!this.$el.contains(e.target)) {
        this.isMoreOpen = false;
      }
    },
    isItemActive(item) {
      if (item.key === "community") {
        return this.$route.path.startsWith("/comunidade");
      }
      if (item.key === "help") {
        return this.$route.path.startsWith("/ajuda") || this.$route.name === "faq";
      }
      return false;
    },
    closeMenus() {
      this.isMobileMenuOpen = false;
      this.isMoreOpen = false;
    },
    changeLocale(lang) {
      this.$i18n.locale = lang;
      localStorage.setItem("lang", lang);
      this.closeMenus();
    },
    toggleTheme() {
      this.theme = this.theme === "light" ? "dark" : "light";
      localStorage.setItem("theme", this.theme);
      this.applyTheme();
    },
    applyTheme() {
      if (this.theme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
    },
  },
};
</script>

<style scoped>
.nav-controls-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.more-menu-item {
  position: relative;
}

.more-menu-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  font-weight: 600;
  color: #cbd5e1;
  background: transparent;
  border: 1px solid transparent;
  padding: 9px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.more-menu-btn:hover,
.more-menu-btn.open {
  color: #f8fafc;
  background: rgba(255, 255, 255, 0.1);
}

.more-menu-btn.active {
  color: #0f172a;
  background: #fbbf24;
  box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3);
}

.more-dropdown {
  position: absolute;
  top: calc(100% + 14px);
  right: 0;
  min-width: 175px;
  list-style: none;
  margin: 0;
  padding: 8px;
  background: rgba(15, 23, 42, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 1001;
}

.more-dropdown li a {
  display: block;
  padding: 9px 14px;
  border-radius: 10px;
  font-size: 13.5px;
  white-space: nowrap;
}

.theme-toggle-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #e2e8f0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.theme-toggle-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.28);
  color: #fbbf24;
}

@media (max-width: 680px) {
  .nav-controls-group {
    justify-content: space-between;
    padding: 8px 6px 2px;
    margin-top: 6px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }
}
</style>
