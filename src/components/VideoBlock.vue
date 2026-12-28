<template>
  <section
    ref="root"
    class="video-band"
    :class="{ 'is-playing': isPlaying }"
  >
    <!-- Mientras no esté a la vista: sólo el poster (no descarga el video) -->
    <video
      v-if="shouldLoad"
      ref="video"
      class="video-bg"
      :poster="poster"
      muted
      loop
      playsinline
      disablepictureinpicture
      preload="none"
      aria-hidden="true"
      tabindex="-1"
      @playing="onPlaying"
    >
      <source :src="src" type="video/mp4" />
    </video>
    <div
      v-else
      class="video-bg video-poster"
      :style="{ backgroundImage: `url(${poster})` }"
      aria-hidden="true"
    ></div>

    <!-- Velo oscuro para que el texto se lea -->
    <div class="video-overlay" aria-hidden="true"></div>

    <div class="video-content">
      <slot>
        <h2 class="video-title">{{ title }}</h2>
        <p v-if="text" class="video-text">{{ text }}</p>
      </slot>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  // Para cambiar el video, dejá el archivo en public/assets y actualizá este src.
  src: { type: String, default: '/assets/Balanza_comprimido.mp4' },
  poster: { type: String, default: '/assets/accidente-trabajo.jpg' },
  title: {
    type: String,
    default: 'Defensa de los derechos del trabajador accidentado',
  },
  text: {
    type: String,
    default:
      'Accidentes de trabajo y enfermedades profesionales en Río Grande, Tierra del Fuego.',
  },
});

const root = ref(null);
const video = ref(null);
const shouldLoad = ref(false);
const isPlaying = ref(false);

let observer = null;

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function onPlaying() {
  isPlaying.value = true;
}

function startVideo() {
  // Si el usuario pidió reducir movimiento, dejamos sólo el poster.
  if (prefersReducedMotion()) return;
  shouldLoad.value = true;
  // Esperamos a que Vue monte el <video> y recién ahí reproducimos.
  requestAnimationFrame(() => {
    const el = video.value;
    if (!el) return;
    el.load();
    const p = el.play();
    if (p && typeof p.catch === 'function') {
      // Si el navegador bloquea el autoplay, queda el poster: no rompe nada.
      p.catch(() => {});
    }
  });
}

onMounted(() => {
  if (!('IntersectionObserver' in window)) {
    // Sin soporte: cargamos al montar (poco frecuente en navegadores actuales).
    startVideo();
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startVideo();
          if (observer) observer.disconnect();
        }
      });
    },
    // Empieza a precargar un poco antes de que la sección entre del todo.
    { rootMargin: '200px 0px', threshold: 0.01 }
  );
  if (root.value) observer.observe(root.value);
});

onBeforeUnmount(() => {
  if (observer) observer.disconnect();
  const el = video.value;
  if (el) {
    el.pause();
    el.removeAttribute('src');
    el.load();
  }
});
</script>

<style scoped>
.video-band {
  position: relative;
  width: 100%;
  min-height: 60vh;
  max-height: 560px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: #0c1a2b;
}

.video-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.video-poster {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.video-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 22, 38, 0.55) 0%,
    rgba(10, 22, 38, 0.65) 100%
  );
}

.video-content {
  position: relative;
  z-index: 1;
  max-width: 900px;
  padding: 40px 24px;
  text-align: center;
  color: #ffffff;
}

.video-title {
  margin: 0 0 14px;
  font-size: 2rem;
  line-height: 1.25;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
}

.video-text {
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.6;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
}

@media (max-width: 768px) {
  .video-band {
    min-height: 48vh;
  }
  .video-title {
    font-size: 1.5rem;
  }
  .video-text {
    font-size: 1rem;
  }
}
</style>
