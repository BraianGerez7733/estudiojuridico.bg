import { createRouter, createWebHistory } from 'vue-router';
import { seoForRoute } from './seo';

// Lazy load page components to enable code‑splitting. Each route
// corresponds to a top‑level view. Dynamic imports automatically
// create separate chunks during the build process.
const Home = () => import('@/pages/Home.vue');
const Services = () => import('@/pages/Services.vue');
const Service = () => import('@/pages/Service.vue');
const FAQs = () => import('@/pages/FAQs.vue');
const Articles = () => import('@/pages/Articles.vue');
const Article = () => import('@/pages/Article.vue');
const Apps = () => import('@/pages/Apps.vue');
const Contact = () => import('@/pages/Contact.vue');
const Where = () => import('@/pages/Where.vue');
const Veredicta = () => import('@/pages/Veredicta.vue');
const Almanaque = () => import('@/pages/Almanaque.vue');
const Recursos = () => import('@/pages/Recursos.vue');
const Perfil = () => import('@/pages/Perfil.vue');
const Identificacion = () => import('@/pages/Identificacion.vue');
const Herramientas = () => import('@/pages/Herramientas.vue');
const JurisprudenciaCsjn = () => import('@/pages/JurisprudenciaCsjn.vue');

// Timeline Process Pages
const Hechos = () => import('@/pages/Hechos.vue');
const SRT = () => import('@/pages/SRT.vue');
const Impugnacion = () => import('@/pages/Impugnacion.vue');
const ViaJudicial = () => import('@/pages/ViaJudicial.vue');
const Privacidad = () => import('@/pages/Privacidad.vue');
const NotFound = () => import('@/pages/NotFound.vue');


const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/servicios', name: 'Servicios', component: Services },
  { path: '/servicios/:slug', name: 'ServicioDetalle', component: Service, props: true },
  { path: '/faqs', name: 'FAQs', component: FAQs },
  { path: '/articulos', name: 'Articulos', component: Articles },
  { path: '/articulos/:slug', name: 'ArticuloDetalle', component: Article, props: true },
  { path: '/aplicaciones', name: 'Aplicaciones', component: Apps },
  { path: '/contacto', name: 'Contacto', component: Contact },
  { path: '/donde-estamos', name: 'DondeEstamos', component: Where },
  { path: '/veredicta', name: 'Veredicta', component: Veredicta },
  { path: '/almanaque', name: 'Almanaque', component: Almanaque },
  { path: '/recursos', name: 'Recursos', component: Recursos },
  { path: '/perfil', name: 'Perfil', component: Perfil },
  { path: '/identificacion', name: 'Identificacion', component: Identificacion },
  { path: '/herramientas', name: 'Herramientas', component: Herramientas },
  { path: '/herramientas/jurisprudencia-csjn', name: 'JurisprudenciaCsjn', component: JurisprudenciaCsjn },
  { path: '/hechos', name: 'Hechos', component: Hechos },
  { path: '/srt', name: 'SRT', component: SRT },
  { path: '/impugnacion', name: 'Impugnacion', component: Impugnacion },
  { path: '/via-judicial', name: 'ViaJudicial', component: ViaJudicial },
  { path: '/privacidad', name: 'Privacidad', component: Privacidad },
  // Cualquier otra URL: página 404 (con noindex).
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 100 };
    return { top: 0 };
  }
});

// SEO por página (título, descripción, canonical, og:url).
router.afterEach((to) => {
  seoForRoute(to);
});

export default router;