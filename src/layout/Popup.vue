<template>
  <div v-if="showModal" class="popup-overlay" @click.self="closeModal">
    <div class="popup-box">
      <button
        type="button"
        class="close-btn"
        aria-label="Fechar"
        @click="closeModal"
      >
        <i class="fa fa-times"></i>
      </button>

      <template v-if="isLivePeriod">
        <img src="@/assets/imgs/live.png" />
        <div class="popup-content">
          Acesse a live em:
          <a href="/live" @click="closeModal" class="text-white">
            louvorja.com.br/live
          </a>
        </div>
      </template>

      <template v-else>
        <div class="popup-header">
          <h3>📸 Já conhece nosso Instagram?</h3>
        </div>

        <div class="popup-content">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
            alt="Instagram"
            class="insta-logo"
          />

          <h3>@louvorja.app</h3>

          <p>Siga nossa página, curta e compartilhe.</p>

          <router-link
            :to="{ name: 'instagram' }"
            target="_blank"
            class="follow-btn"
          >
            Seguir no Instagram
          </router-link>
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
  background: rgba(11, 17, 32, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  padding: 16px;
}

.popup-box {
  width: 420px;
  max-width: 100%;
  background: rgba(15, 23, 42, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  position: relative;
  animation: pop 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes pop {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.close-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  width: 34px;
  height: 34px;
  font-size: 14px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #cbd5e1;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
  z-index: 2;
}

.close-btn:hover {
  background: rgba(239, 68, 68, 0.85);
  border-color: rgba(239, 68, 68, 0.9);
  color: #ffffff;
}

.popup-header {
  padding: 22px 54px 18px;
  text-align: center;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.popup-header h3 {
  color: #f8fafc;
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.popup-content {
  padding: 28px 28px 32px;
  text-align: center;
}

.insta-logo {
  width: 68px;
  margin-bottom: 18px;
  filter: drop-shadow(0 4px 12px rgba(225, 48, 108, 0.35));
}

.popup-content h3 {
  color: #fbbf24;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 8px;
}

.popup-content p {
  color: #94a3b8;
  margin-bottom: 24px;
  font-size: 15px;
  line-height: 1.6;
}

.follow-btn {
  display: inline-block;
  background: linear-gradient(
    45deg,
    #f09433 0%,
    #e6683c 25%,
    #dc2743 50%,
    #cc2366 75%,
    #bc1888 100%
  );
  color: #ffffff;
  text-decoration: none;
  padding: 13px 32px;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 15px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  box-shadow: 0 4px 15px rgba(220, 39, 67, 0.4);
}

.follow-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(220, 39, 67, 0.6);
  color: #ffffff;
}
</style>
