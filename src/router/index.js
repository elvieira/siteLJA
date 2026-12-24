import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";

const About = () => import("@/views/About.vue");
const Download = () => import("@/views/Download.vue");
const Live = () => import("@/views/Live.vue");
const Contact = () => import("@/views/Contact.vue");
const Donation = () => import("@/views/Donation.vue");
const Community = () => import("@/views/Community.vue");
const CommunityDetails = () => import("@/views/CommunityDetails.vue");
const Dev = () => import("@/views/Dev.vue");
const Help = () => import("@/views/Help.vue");
const HelpItem = () => import("@/views/HelpItem.vue");
const FAQ = () => import("@/views/FAQ.vue");
const Version = () => import("@/views/Version.vue");
const NotFound = () => import("@/views/NotFound.vue");

const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/programa",
    name: "about",
    component: About,
  },
  {
    path: "/download",
    name: "download",
    component: Download,
  },
  {
    path: "/live",
    name: "live",
    //component: Live,
    beforeEnter(to, from, next) {
      window.location.href = "https://www.youtube.com/live/VKikBUIgDO0";
      next(false);
    },
  },
  {
    path: "/comunidade",
    name: "community",
    component: Community,
  },
  {
    path: "/comunidade/:slug",
    name: "community-details",
    component: CommunityDetails,
    props: true,
  },
  {
    path: "/contato",
    name: "contact",
    component: Contact,
  },
  {
    path: "/doacao",
    name: "donation",
    component: Donation,
  },
  {
    path: "/ajuda",
    name: "help",
    component: Help,
  },
  {
    path: "/ajuda/:slug",
    name: "help-item",
    component: HelpItem,
    props: (route) => ({ slug: route.params.slug }),
  },
  {
    path: "/faq",
    name: "faq",
    component: FAQ,
  },
  {
    path: "/versao",
    name: "version",
    component: Version,
  },
  {
    path: "/dev",
    name: "dev",
    component: Dev,
  },
  {
    path: "/drive",
    name: "drive",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_DRIVE_URL;
      next(false);
    },
  },
  {
    path: "/drive_es",
    name: "es_drive",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_ES_DRIVE_URL;
      next(false);
    },
  },
  {
    path: "/whatsapp",
    name: "whatsapp",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_WHATSAPP_URL;
      next(false);
    },
  },
  {
    path: "/telegram",
    name: "telegram",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_TELEGRAM_URL;
      next(false);
    },
  },
  {
    path: "/telegram-dev",
    name: "telegram-dev",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_TELEGRAM_DEV_URL;
      next(false);
    },
  },
  {
    path: "/facebook",
    name: "facebook",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_FACEBOOK_URL;
      next(false);
    },
  },
  {
    path: "/instagram",
    name: "instagram",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_INSTAGRAM_URL;
      next(false);
    },
  },
  {
    path: "/youtube",
    name: "youtube",
    beforeEnter(to, from, next) {
      window.location.href = import.meta.env.VITE_YOUTUBE_URL;
      next(false);
    },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL ?? "/"),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    }
    return { top: 0, left: 0 };
  },
});

router.afterEach(() => {
  window.scrollTo(0, 0);
});

export default router;
