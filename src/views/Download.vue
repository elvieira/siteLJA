<template>
  <section class="download-page spad set-bg">
    <div class="container text-white">
      <div class="row align-items-center">
        <!-- Left Column: Info -->
        <div class="col-lg-6 mb-5 mb-lg-0">
          <div class="section-title text-left">
            <h2>{{ $t("download.title") }}</h2>
          </div>
          <h4 class="mb-4 text-warning">{{ $t("download.subtitle") }}</h4>
          <p class="mb-5 lead">{{ $t("download.description") }}</p>

          <div class="sys-req">
            <h5 class="d-flex align-items-center gap-2">
              <i class="fa fa-info-circle text-warning"></i>
              <span>{{ $t("download.requirements_title") }}</span>
            </h5>
            <ul class="list-unstyled mt-4 mb-0">
              <li
                v-for="(req, index) in $tm('download.requirements')"
                :key="index"
                class="req-item"
              >
                <i class="fa fa-check text-success"></i>
                <span v-html="req"></span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right Column: Download Cards -->
        <div class="col-lg-6 ps-lg-5">
          <div class="download-cards">
            <!-- Windows PT -->
            <a
              href="https://api.louvorja.com.br/pt/download"
              target="_blank"
              :class="['dl-card', { 'dl-recommended': lang === 'pt' }]"
            >
              <div class="dl-icon">
                <i class="fa fa-windows"></i>
              </div>
              <div class="dl-info">
                <div class="dl-title-row">
                  <h4>{{ $t("download.button.pt") }}</h4>
                  <span v-if="lang === 'pt'" class="dl-badge">Recomendado</span>
                </div>
                <p>{{ $t("download.button.pt_desc") }}</p>
              </div>
              <div class="dl-action" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
              </div>
            </a>

            <!-- Windows ES -->
            <a
              href="https://api.louvorja.com.br/es/download"
              target="_blank"
              :class="['dl-card', { 'dl-recommended': lang === 'es' }]"
            >
              <div class="dl-icon">
                <i class="fa fa-windows"></i>
              </div>
              <div class="dl-info">
                <div class="dl-title-row">
                  <h4>{{ $t("download.button.es") }}</h4>
                  <span v-if="lang === 'es'" class="dl-badge">Recomendado</span>
                </div>
                <p>{{ $t("download.button.es_desc") }}</p>
              </div>
              <div class="dl-action" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
              </div>
            </a>

            <!-- Web App -->
            <a
              href="https://app.louvorja.com.br/"
              target="_blank"
              class="dl-card dl-web"
            >
              <div class="dl-icon">
                <i class="fa fa-globe"></i>
              </div>
              <div class="dl-info">
                <h4>{{ $t("download.button.app") }}</h4>
                <p>{{ $t("download.button.app_desc") }}</p>
              </div>
              <div class="dl-action" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </div>
            </a>

            <!-- Other Options / Community Multiplatform -->

            <router-link
              :to="{ name: 'community' }"
              class="dl-card dl-community"
            >
              <div class="dl-icon">
                <i class="fa fa-cubes"></i>
              </div>
              <div class="dl-info">
                <h4>{{ $t("download.button.community") }}</h4>
                <p>{{ $t("download.button.community_desc") }}</p>
              </div>
              <div class="dl-action" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "DownloadPage",
  computed: {
    lang() {
      return this.$i18n.locale;
    },
  },
};
</script>
