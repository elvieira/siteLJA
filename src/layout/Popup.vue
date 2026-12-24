<template>
  <div v-if="showModal" class="popup-overlay" @click.self="closeModal">
    <div class="popup-box" role="dialog" aria-modal="true" aria-labelledby="popup-title">
      <div class="popup-glow" aria-hidden="true"></div>

      <button
        type="button"
        class="close-btn"
        aria-label="Fechar"
        @click="closeModal"
      >
        <svg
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
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>

      <template v-if="isLivePeriod">
        <img src="@/assets/imgs/live.png" alt="Live Louvor JA" class="live-banner" />
        <div class="popup-content">
          <p class="popup-desc">Acesse a live em:</p>
          <a href="/live" @click="closeModal" class="follow-btn">
            louvorja.com.br/live
          </a>
        </div>
      </template>

      <template v-else>
        <div class="popup-content">
          <div class="insta-badge" aria-hidden="true">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.9"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </div>

          <h3 id="popup-title" class="popup-title">Já conhece nosso Instagram?</h3>

          <span class="insta-handle">@louvorja.app</span>

          <p class="popup-desc">
            Siga nossa página, curta e compartilhe novidades do Louvor JA.
          </p>

          <div class="popup-actions">
            <router-link
              :to="{ name: 'instagram' }"
              target="_blank"
              class="follow-btn"
              @click="closeModal"
            >
              <span>Seguir no Instagram</span>
              <svg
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
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </router-link>

            <button type="button" class="dismiss-btn" @click="closeModal">
              Agora não
            </button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: "PopupLayout",

  data() {
    return {
      showModal: false,
      now: new Date(),
    };
  },

  computed: {
    isLivePeriod() {
      //const endDate = new Date(2026, 10, 23, 23, 59, 59, 999);
      //return this.now <= endDate;
      return false;
    },

    storageKey() {
      return this.isLivePeriod
        ? "livePopupLastShown"
        : "instagramPopupLastShown";
    },

    showAgainAfterDays() {
      return this.isLivePeriod ? 3 : 14;
    },
  },

  mounted() {
    this.checkPopupDisplay();
  },

  methods: {
    checkPopupDisplay() {
      this.now = new Date();

      const lastShown = localStorage.getItem(this.storageKey);
      const now = Date.now();

      const interval = this.showAgainAfterDays * 24 * 60 * 60 * 1000;

      if (!lastShown || now - parseInt(lastShown) > interval) {
        this.showModal = true;
      }
    },

    closeModal() {
      localStorage.setItem(this.storageKey, Date.now());

      this.showModal = false;
    },
  },
};
</script>

<style scoped>
.popup-overlay {
  position: fixed;
  inset: 0;
  background: rgba(6, 10, 20, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 16px;
}

.popup-box {
  width: 390px;
  max-width: 100%;
  background: linear-gradient(180deg, rgba(20, 29, 50, 0.98) 0%, rgba(13, 19, 34, 0.99) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 22px;
  overflow: hidden;
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  position: relative;
  animation: pop 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

.popup-glow {
  position: absolute;
  top: -70px;
  left: 50%;
  transform: translateX(-50%);
  width: 240px;
  height: 150px;
  background: radial-gradient(
    circle,
    rgba(225, 48, 108, 0.22) 0%,
    rgba(247, 119, 55, 0.1) 45%,
    transparent 75%
  );
  pointer-events: none;
}

@keyframes pop {
  from {
    transform: translateY(8px) scale(0.96);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.close-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #94a3b8;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
  z-index: 2;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.24);
  color: #f8fafc;
  transform: scale(1.05);
}

.live-banner {
  width: 100%;
  display: block;
}

.popup-content {
  position: relative;
  z-index: 1;
  padding: 36px 28px 26px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.insta-badge {
  width: 60px;
  height: 60px;
  border-radius: 18px;
  background: linear-gradient(
    135deg,
    #f58529 0%,
    #dd2a7b 50%,
    #8134af 85%,
    #515bd4 100%
  );
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  box-shadow:
    0 10px 24px rgba(221, 42, 123, 0.32),
    inset 0 1px 1px rgba(255, 255, 255, 0.35);
}

.popup-title {
  color: #f8fafc;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  margin: 0 0 10px;
}

.insta-handle {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 9999px;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.22);
  color: #fbbf24;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  margin-bottom: 14px;
}

.popup-desc {
  color: #94a3b8;
  font-size: 14.5px;
  line-height: 1.55;
  max-width: 290px;
  margin: 0 0 24px;
}

.popup-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.follow-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(
    90deg,
    #f09433 0%,
    #e6683c 25%,
    #dc2743 55%,
    #cc2366 80%,
    #bc1888 100%
  );
  color: #ffffff;
  text-decoration: none;
  padding: 12px 20px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 14.5px;
  box-shadow:
    0 6px 18px rgba(220, 39, 67, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    filter 0.2s ease;
}

.follow-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
  box-shadow:
    0 10px 24px rgba(220, 39, 67, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.28);
  color: #ffffff;
}

.dismiss-btn {
  width: 100%;
  background: transparent;
  border: none;
  border-radius: 10px;
  padding: 9px 16px;
  color: #64748b;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.dismiss-btn:hover {
  color: #cbd5e1;
  background: rgba(255, 255, 255, 0.04);
}
</style>
