<script setup lang="ts">
import {
  getAboutIntroParagraphs,
  getArtCollections,
  getProjects,
  getTechGroups
} from '~/data/portfolio'
import ProjectSection from '~/components/home/ProjectSection.vue'

const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { scrollY, easedScrollY } = useScrollY()
const { height: windowHeight } = useWindowSize()
const { locale, isEnglish } = useSiteI18n()

const seoTitle = computed(() => page.value?.seo.title || '吴永龙 portfolio')
const seoDescription = computed(() => locale.value === 'en'
  ? 'Personal portfolio of WYLONG, covering full-stack engineering, IoT, AI systems, visual design, projects, and art collections.'
  : page.value?.seo.description || '')

useSeoMeta({
  title: seoTitle,
  ogTitle: seoTitle,
  description: seoDescription,
  ogDescription: seoDescription,
  ogImage: '/hero/random-1.avif'
})

const viewportHeight = computed(() => {
  return Number.isFinite(windowHeight.value) && windowHeight.value > 0 ? windowHeight.value : 900
})

const coverProgress = computed(() => {
  const height = viewportHeight.value
  const eased = Number.isFinite(easedScrollY.value) ? easedScrollY.value : 0

  // Start later (at 120% viewport height), take longer to complete (by 240%)
  return Math.min(Math.max((eased - height * 1.2) / (height * 1.2), 0), 1)
})

const coverPanelStyle = computed(() => {
  if (coverProgress.value >= 0.999) {
    return {
      transform: 'none',
      willChange: 'auto'
    }
  }

  const liftOffset = (1 - coverProgress.value) * viewportHeight.value * 0.25

  return {
    transform: `translate3d(0, ${liftOffset}px, 0)`,
    willChange: 'transform'
  }
})

const pageScrollProgress = computed(() => {
  if (!import.meta.client) {
    return 0
  }

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight

  if (maxScroll <= 0) {
    return 0
  }

  const raw = Number.isFinite(scrollY.value) ? scrollY.value : 0

  return Math.min(Math.max(raw / maxScroll, 0), 1)
})

const sectionTitleClass = computed(() => isEnglish.value
  ? 'text-4xl leading-none font-black tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl'
  : 'text-5xl leading-none font-black tracking-tight text-neutral-950 sm:text-7xl lg:text-8xl')

const aboutTextClass = computed(() => isEnglish.value
  ? 'space-y-6 text-xl leading-9 text-neutral-700 sm:text-2xl sm:leading-10'
  : 'space-y-7 text-2xl leading-11 text-neutral-700')

const previewEntryLabel = computed(() => locale.value === 'en' ? 'Preview' : '预览入口')
const unavailablePreviewLabel = computed(() => locale.value === 'en' ? 'Preview unavailable' : '暂不可预览')

const techSection = ref<HTMLElement | null>(null)
const techSectionTop = ref(0)
const techSectionHeight = ref(0)
const hasTechSectionMetrics = ref(false)
const aboutIntro = ref<HTMLElement | null>(null)
const aboutIntroTop = ref(0)
const hasAboutIntroMetrics = ref(false)

// ---- Scatter → reassemble + Variable Proximity ----
const aboutMouseX = ref(-9999)
const aboutMouseY = ref(-9999)
const PROX_RADIUS = 160

// Flat correct chars, built after aboutIntroParagraphs is defined
let correctChars: { char: string, index: number }[] = []

// Each character's random starting scatter offset (set once during init)
interface CharScatter { x: number, y: number, rot: number }
let charScatters: CharScatter[] = []

function initCharData() {
  correctChars = []
  for (const p of aboutIntroParagraphs.value) {
    for (const ch of Array.from(p)) {
      correctChars.push({ char: ch, index: correctChars.length })
    }
  }
  // Pre-generate scatter offsets: wide horizontal spread, slight vertical + rotation
  charScatters = correctChars.map(() => ({
    x: (Math.random() - 0.5) * 500,
    y: (Math.random() - 0.5) * 160,
    rot: (Math.random() - 0.5) * 50
  }))
}

function onAboutPointerMove(e: PointerEvent) {
  aboutMouseX.value = e.clientX
  aboutMouseY.value = e.clientY
}
function onAboutPointerLeave() {
  aboutMouseX.value = -9999
  aboutMouseY.value = -9999
}

const charEls: Record<number, HTMLElement> = {}
function setCharEl(index: number) {
  return (el: unknown) => {
    if (el instanceof HTMLElement) charEls[index] = el
    else Reflect.deleteProperty(charEls, index)
  }
}

function getProximityWeight(el: HTMLElement | undefined): number {
  if (!el) return 0
  const rect = el.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  const dist = Math.hypot(aboutMouseX.value - cx, aboutMouseY.value - cy)
  const t = Math.max(0, 1 - dist / PROX_RADIUS)
  return t * t
}

function getCharRevealProgress(index: number): number {
  const total = correctChars.length
  const revealRange = 0.14
  const itemStart = total <= 1 ? 0 : (index / (total - 1)) * (1 - revealRange)
  return Math.min(Math.max((aboutIntroScrollProgress.value - itemStart) / revealRange, 0), 1)
}

function getCombinedCharStyle(index: number): Record<string, string | number> {
  const t = getCharRevealProgress(index)
  // easeOutBack: characters snap into place
  const c1 = 1.70158
  const c3 = c1 + 1
  const ease = t >= 1 ? 1 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)

  const s = charScatters[index] ?? { x: 0, y: 0, rot: 0 }
  const dx = s.x * (1 - ease)
  const dy = s.y * (1 - ease)
  const dr = s.rot * (1 - ease)

  const proxT = getProximityWeight(charEls[index])
  const r = Math.round(55 + proxT * (16 - 55))
  const g = Math.round(55 + proxT * (185 - 55))
  const b = Math.round(55 + proxT * (129 - 55))

  return {
    opacity: 0.25 + ease * 0.75,
    transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${dr}deg)`,
    color: `rgb(${r},${g},${b})`
  }
}

const aboutIntroParagraphs = computed(() => getAboutIntroParagraphs(isEnglish.value))

watch(aboutIntroParagraphs, () => initCharData(), { immediate: true })

const techGroups = computed(() => getTechGroups(isEnglish.value))
const projects = computed(() => getProjects(isEnglish.value))
const artCollections = computed(() => getArtCollections(isEnglish.value))
const {
  activeCollection: activeWorkCollection,
  activeImage: activeGalleryImage,
  openCollection: openWorkCollection,
  closeCollection: closeWorkCollection,
  openImage: openGalleryImage,
  closeImage: closeGalleryImage
} = useArtGallery(artCollections)

const artAccordionItems = computed(() => artCollections.value.map(collection => ({
  image: collection.cover,
  label: collection.title,
  alt: collection.title
})))

function handleArtAccordionSelect(index: number) {
  const collection = artCollections.value[index]
  if (collection) openWorkCollection(collection.slug)
}

const indexedTechGroups = computed(() => {
  let index = 0

  return techGroups.value.map((group) => {
    const groupIndex = index++
    const items = group.items.map(item => ({
      ...item,
      index: index++
    }))

    return {
      ...group,
      index: groupIndex,
      items
    }
  })
})

const techItemsCount = computed(() => {
  return techGroups.value.reduce((total, group) => total + group.items.length + 1, 0)
})

const indexedAboutIntroParagraphs = computed(() => {
  let index = 0

  return aboutIntroParagraphs.value.map(paragraph => ({
    text: paragraph,
    chars: Array.from(paragraph).map(ch => ({
      char: ch,
      index: index++
    }))
  }))
})

const aboutIntroScrollProgress = computed(() => {
  if (!hasAboutIntroMetrics.value) {
    return 0
  }

  const height = viewportHeight.value
  const eased = Number.isFinite(easedScrollY.value) ? easedScrollY.value : 0

  if (import.meta.client && aboutIntro.value) {
    const introTop = aboutIntro.value.getBoundingClientRect().top
    const startTop = height * 0.82
    const endTop = height * 0.46

    return Math.min(Math.max((startTop - introTop) / (startTop - endTop), 0), 1)
  }

  const start = aboutIntroTop.value - height * 0.82
  const end = aboutIntroTop.value - height * 0.46

  return Math.min(Math.max((eased - start) / (end - start), 0), 1)
})

const techScrollProgress = computed(() => {
  if (!hasTechSectionMetrics.value) {
    return 0
  }

  const height = viewportHeight.value
  const sectionHeight = techSectionHeight.value || height
  const start = techSectionTop.value - height * 0.78
  const end = techSectionTop.value + sectionHeight - height * 0.22
  const eased = Number.isFinite(easedScrollY.value) ? easedScrollY.value : 0

  return Math.min(Math.max((eased - start) / (end - start), 0), 1)
})

function getTechItemStyle(index: number) {
  const total = techItemsCount.value
  const itemRatio = total <= 1 ? 0 : index / (total - 1)
  const revealRange = 0.055
  const exitRange = 0.055
  const revealStart = itemRatio * (0.56 - revealRange)
  const exitStart = 0.5 + itemRatio * (0.48 - exitRange)
  const revealProgress = Math.min(Math.max((techScrollProgress.value - revealStart) / revealRange, 0), 1)
  const exitProgress = Math.min(Math.max((techScrollProgress.value - exitStart) / exitRange, 0), 1)
  // easeOutBack: items "pop" into place with a slight jelly overshoot.
  const c1 = 1.70158
  const c3 = c1 + 1
  const t = revealProgress
  const revealEase = revealProgress === 0
    ? 0
    : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
  const exitEase = exitProgress ** 2
  const opacity = Math.min(revealEase * 1.15, 1) * (1 - exitEase)
  const translateY = (1 - revealEase) * 72 + exitEase * 48
  const scale = 0.94 + revealEase * 0.06 - exitEase * 0.03

  return {
    opacity,
    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`
  }
}

function updateScrollSectionMetrics() {
  if (aboutIntro.value) {
    aboutIntroTop.value = aboutIntro.value.getBoundingClientRect().top + window.scrollY
    hasAboutIntroMetrics.value = true
  }

  if (techSection.value) {
    techSectionTop.value = techSection.value.getBoundingClientRect().top + window.scrollY
    techSectionHeight.value = techSection.value.offsetHeight
    hasTechSectionMetrics.value = true
  }
}

onMounted(() => {
  updateScrollSectionMetrics()
  window.addEventListener('resize', updateScrollSectionMetrics)
  requestAnimationFrame(updateScrollSectionMetrics)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScrollSectionMetrics)
})
</script>

<template>
  <div v-if="page">
    <PageScrollProgress
      :progress="pageScrollProgress"
      :viewport-height="viewportHeight"
      :label="locale === 'en' ? 'Page scroll progress' : '页面滚动进度'"
    />

    <div class="relative w-full overflow-x-clip">
      <div class="relative h-[300vh] bg-[#1A1A1A]">
        <LandingHero
          :page
          :scroll-y="easedScrollY"
        />
      </div>

      <section
        class="relative z-[1] -mt-[100vh] min-h-screen overflow-visible rounded-t-[2rem] bg-default ring-1 ring-default/60 sm:rounded-t-[3rem]"
        :style="coverPanelStyle"
      >
        <div class="min-h-screen bg-white px-6 py-20 text-neutral-950 sm:px-10 lg:px-16 lg:py-28">
          <div class="mx-auto max-w-6xl">
            <div class="max-w-4xl">
              <h2
                id="about-intro"
                class="scroll-mt-20"
                :class="sectionTitleClass"
              >
                {{ locale === 'en' ? 'About Me' : '个人简介' }}
              </h2>
            </div>

            <div class="mt-18 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div class="relative mx-auto w-full max-w-md">
                <div class="relative overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white">
                  <AvatarFlip
                    front-src="/avatar.jpg"
                    back-src="/selfie.jpg"
                    :alt="locale === 'en' ? 'WYLONG avatar' : '吴永龙头像'"
                    :cols="10"
                    :rows="12"
                  />
                </div>
              </div>

              <div class="space-y-8">
                <p class="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
                  {{ locale === 'en' ? 'Hi, I am WYLONG' : 'Hi，我是吴永龙' }}
                </p>
                <div
                  ref="aboutIntro"
                  data-motion="about-intro"
                  :class="aboutTextClass"
                  @pointermove="onAboutPointerMove"
                  @pointerleave="onAboutPointerLeave"
                >
                  <p
                    v-for="paragraph in indexedAboutIntroParagraphs"
                    :key="paragraph.text"
                    class="whitespace-pre-wrap"
                  >
                    <span
                      v-for="char in paragraph.chars"
                      :key="char.index"
                      :ref="setCharEl(char.index)"
                      class="inline-block will-change-[opacity,transform,color] transition-colors duration-200"
                      :style="getCombinedCharStyle(char.index)"
                    >{{ char.char }}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <section
            id="tech-stack"
            ref="techSection"
            class="soft-section-band relative mx-auto mt-24 max-w-7xl overflow-hidden px-0 py-10 sm:mt-32 lg:py-16 scroll-mt-16"
          >
            <div class="pointer-events-none absolute inset-0 opacity-55">
              <div class="absolute left-[8%] top-[12%] size-1 rounded-full bg-neutral-400" />
              <div class="absolute right-[12%] top-[20%] size-1.5 rounded-full bg-neutral-300" />
              <div class="absolute left-[28%] top-[45%] size-1 rounded-full bg-neutral-300" />
              <div class="absolute bottom-[18%] right-[24%] size-1 rounded-full bg-neutral-400" />
              <div class="absolute bottom-[10%] left-[18%] size-1.5 rounded-full bg-neutral-300" />
            </div>

            <div class="relative mb-14 max-w-4xl">
              <h2 :class="sectionTitleClass">
                {{ locale === 'en' ? 'Tech Stack' : '我的技术栈' }}
              </h2>
            </div>

            <div class="relative space-y-12 lg:space-y-14">
              <div
                v-for="group in indexedTechGroups"
                :key="group.title"
                class="grid gap-5 lg:grid-cols-[240px_1fr] lg:gap-8"
              >
                <div>
                  <h3
                    class="text-3xl leading-none font-black tracking-tight text-neutral-300 will-change-[opacity,transform] sm:text-4xl lg:text-5xl"
                    :style="getTechItemStyle(group.index)"
                  >
                    {{ group.title }}
                  </h3>
                </div>

                <div class="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
                  <div
                    v-for="item in group.items"
                    :key="item.label"
                    class="tech-item flex min-w-0 items-center gap-4 text-neutral-700 will-change-[opacity,transform]"
                    :style="getTechItemStyle(item.index)"
                  >
                    <img
                      v-if="item.logo"
                      :src="item.logo"
                      :alt="`${item.label} logo`"
                      class="tech-item-icon size-10 shrink-0 object-contain"
                    >
                    <UIcon
                      v-else
                      :name="item.icon"
                      class="tech-item-icon size-10 shrink-0"
                      :style="{ color: item.color }"
                    />
                    <span class="min-w-0 whitespace-nowrap text-xl font-semibold tracking-tight text-neutral-700 sm:text-2xl">
                      {{ item.label }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <ProjectSection
            :projects="projects"
            :locale="locale"
            :section-title-class="sectionTitleClass"
            :preview-entry-label="previewEntryLabel"
            :unavailable-preview-label="unavailablePreviewLabel"
          />

          <section
            class="relative mx-auto max-w-7xl pb-32 pt-8 sm:pt-12 lg:pb-40"
          >
            <div
              id="design-styles"
              class="scroll-mt-16"
            >
              <h2 :class="sectionTitleClass">
                {{ locale === 'en' ? 'Design Styles' : '设计风格' }}
              </h2>
              <ArtWorldMap class="mt-12 sm:mt-16" />
            </div>

            <div
              id="art-collections"
              class="scroll-mt-16 mt-14 sm:mt-16"
            >
              <h2 :class="sectionTitleClass">
                {{ locale === 'en' ? 'Art Collections' : '艺术作品集' }}
              </h2>
            </div>

            <div class="mx-auto mt-8 max-w-7xl sm:mt-10">
              <ArtAccordionGallery
                :items="artAccordionItems"
                :default-index="0"
                :height="600"
                :gap="10"
                :radius="16"
                :expand-ratio="0.52"
                accent-color="#10b981"
                overlay-color="#060010"
                text-color="#ffffff"
                trigger="hover"
                :show-labels="true"
                :grayscale="true"
                :aria-label="locale === 'en' ? 'Art collections accordion gallery' : '艺术作品集折叠画廊'"
                @select="handleArtAccordionSelect"
              />
            </div>
          </section>
        </div>
      </section>

      <ArtGalleryOverlay
        :collection="activeWorkCollection"
        :active-image="activeGalleryImage"
        :is-english="isEnglish"
        @close-collection="closeWorkCollection"
        @open-image="openGalleryImage"
        @close-image="closeGalleryImage"
      />
      <MobileExperienceNotice :is-english="isEnglish" />
    </div>
  </div>
</template>

<style scoped>
.soft-section-band {
  background: #ffffff;
  box-shadow: 0 0 0 100vmax #ffffff;
  clip-path: inset(0 -100vmax);
}

.tech-item-icon {
  transition: transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1);
  transform-origin: center;
}

.tech-item:hover .tech-item-icon {
  transform: scale(1.18) rotate(-4deg);
}
</style>
