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
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
    <ul class="main-menu" :class="{ 'mobile-open': isMobileMenuOpen }">
      <li>
        <router-link :to="{ name: 'home' }" @click="isMobileMenuOpen = false">{{
          $t("menu.home")
        }}</router-link>
      </li>
      <li>
        <router-link :to="{ name: 'about' }" @click="isMobileMenuOpen = false">
          {{ $t("menu.about") }}
        </router-link>
      </li>
      <li>
        <router-link
          :to="{ name: 'download' }"
          @click="isMobileMenuOpen = false"
        >
          {{ $t("menu.download") }}
        </router-link>
      </li>
      <li>
        <router-link
          :to="{ name: 'community' }"
          :class="{
            'router-link-active': $route.path.startsWith('/comunidade'),
          }"
          @click="isMobileMenuOpen = false"
        >
          {{ $t("menu.community") }}
        </router-link>
      </li>
      <li>
        <router-link
          :to="{ name: 'help' }"
          :class="{
            'router-link-active':
              $route.path.startsWith('/ajuda') || $route.name === 'faq',
          }"
          @click="isMobileMenuOpen = false"
        >
          {{ $t("menu.help") }}
        </router-link>
      </li>
      <li>
        <router-link
          :to="{ name: 'contact' }"
          @click="isMobileMenuOpen = false"
        >
          {{ $t("menu.contact") }}
        </router-link>
      </li>
      <li>
        <router-link
          :to="{ name: 'donation' }"
          @click="isMobileMenuOpen = false"
        >
          {{ $t("menu.donation") }}
        </router-link>
      </li>
      <li class="lang-switch">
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
      </li>
      <li class="theme-switch">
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
export default {
  name: "HeaderLayout",
  data() {
    return {
      isMobileMenuOpen: false,
      theme: "dark",
    };
  },
  mounted() {
    const saved = localStorage.getItem("theme");
    this.theme = saved === "light" ? "light" : "dark";
    this.applyTheme();
  },
  computed: {
    flag() {
      const flags = {
        pt: "br",
        es: "es",
      };
      return flags[this.$i18n.locale] || "br";
    },
  },
  methods: {
    changeLocale(lang) {
      this.$i18n.locale = lang;
      localStorage.setItem("lang", lang);
      this.isMobileMenuOpen = false;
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
.theme-switch {
  display: flex;
  align-items: center;
  margin-left: 8px;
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

:global(html[data-theme="light"]) .theme-toggle-btn {
  border-color: rgba(15, 23, 42, 0.14);
  background: rgba(15, 23, 42, 0.05);
  color: #334155;
}

:global(html[data-theme="light"]) .theme-toggle-btn:hover {
  background: rgba(15, 23, 42, 0.1);
  border-color: rgba(15, 23, 42, 0.24);
  color: #d97706;
}
</style>
